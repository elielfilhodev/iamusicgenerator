import express from "express";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = express.Router();

// Prisma Client e Stripe condicionais - só carregam se não estiver em modo mock
let prisma: any = null;
let Stripe: any = null;
let stripe: any = null;
const MOCK_MODE = process.env.MOCK_MODE === "true";

// Tipo para Stripe (para TypeScript)
type StripeEvent = any;

if (!MOCK_MODE) {
  try {
    const { PrismaClient } = require("@prisma/client");
    prisma = new PrismaClient();

    Stripe = require("stripe");
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
      apiVersion: "2024-06-20",
    });
  } catch (error) {
    console.warn("Dependências não encontradas. Execute 'npm install' e 'npm run prisma:generate'");
  }
}

router.post("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { trackId } = req.body;
    const userId = req.userId;

    if (!trackId || !userId) {
      return res
        .status(400)
        .json({ error: "TrackId e autenticação são obrigatórios" });
    }

    const track = await prisma.track.findUnique({
      where: { id: trackId },
      include: {
        prompt: true,
      },
    });

    if (!track || track.prompt.userId !== userId) {
      return res.status(404).json({ error: "Música não encontrada" });
    }

    // Verificar se já foi pago
    const existingPayment = await prisma.payment.findFirst({
      where: {
        userId,
        trackId,
        status: "completed",
      },
    });

    if (existingPayment) {
      return res.json({
        url: null,
        message: "Música já foi comprada",
      });
    }

    // Criar sessão de checkout do Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "brl",
            product_data: {
              name: track.title,
            },
            unit_amount: 990, // R$ 9,90 em centavos
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/library?success=true`,
      cancel_url: `${process.env.FRONTEND_URL || "http://localhost:3000"}/library?canceled=true`,
      metadata: {
        userId,
        trackId,
      },
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Erro ao criar pagamento:", error);
    res.status(500).json({ error: "Erro ao processar pagamento" });
  }
});

// Webhook do Stripe (para produção)
router.post("/webhook", express.raw({ type: "application/json" }), async (req, res) => {
  const sig = req.headers["stripe-signature"];

  if (!sig) {
    return res.status(400).send("Missing signature");
  }

  let event: StripeEvent;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;

    await prisma.payment.create({
      data: {
        userId: session.metadata?.userId || "",
        trackId: session.metadata?.trackId || "",
        amount: (session.amount_total || 0) / 100,
        status: "completed",
      },
    });
  }

  res.json({ received: true });
});

export default router;


import express from "express";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { mockUser } from "../mock/data";

const router = express.Router();

// Prisma Client condicional - só carrega se não estiver em modo mock
let prisma: any = null;
const MOCK_MODE = process.env.MOCK_MODE === "true";

if (!MOCK_MODE) {
  try {
    const { PrismaClient } = require("@prisma/client");
    prisma = new PrismaClient();
  } catch (error) {
    console.warn("Prisma Client não encontrado. Execute 'npm run prisma:generate'");
  }
}

router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    // Modo mock - retorna dados fictícios sem usar banco
    if (MOCK_MODE) {
      console.log("🔧 [MOCK MODE] Retornando dados do usuário mockado");
      return res.json(mockUser);
    }

    const userId = req.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        prompts: {
          include: {
            track: true,
          },
        },
        payments: {
          where: {
            status: "completed",
          },
        },
        _count: {
          select: {
            prompts: true,
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    const tracksCount = user.prompts.filter((p) => p.track !== null).length;

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      tracksCount,
      paidTracksCount: user.payments.length,
    });
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ error: "Erro ao buscar dados do usuário" });
  }
});

export default router;


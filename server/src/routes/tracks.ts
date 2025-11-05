import express from "express";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { mockTracks } from "../mock/data";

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
      console.log("🔧 [MOCK MODE] Retornando tracks mockados");
      return res.json(mockTracks);
    }

    const userId = req.userId;

    const tracks = await prisma.track.findMany({
      where: {
        prompt: {
          userId,
        },
      },
      include: {
        prompt: true,
        payments: {
          where: {
            userId,
            status: "completed",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const tracksWithStatus = tracks.map((track) => ({
      id: track.id,
      title: track.title,
      audioUrl: track.audioUrl,
      duration: track.duration,
      createdAt: track.createdAt,
      paymentStatus:
        track.payments.length > 0 ? "paid" : "pending",
    }));

    res.json(tracksWithStatus);
  } catch (error) {
    console.error("Erro ao buscar tracks:", error);
    res.status(500).json({ error: "Erro ao buscar músicas" });
  }
});

export default router;


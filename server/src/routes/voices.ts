import express from "express";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { getAvailableVoices, getVoiceInfo } from "../services/elevenlabs";

const router = express.Router();

/**
 * Lista todas as vozes disponíveis no ElevenLabs
 */
router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    if (!process.env.ELEVENLABS_API_KEY) {
      return res.status(503).json({
        error: "ElevenLabs API não configurada",
      });
    }

    const voices = await getAvailableVoices();
    res.json(voices);
  } catch (error) {
    console.error("Erro ao buscar vozes:", error);
    res.status(500).json({ error: "Erro ao buscar vozes disponíveis" });
  }
});

/**
 * Obtém informações de uma voz específica
 */
router.get("/:voiceId", authenticateToken, async (req: AuthRequest, res) => {
  try {
    if (!process.env.ELEVENLABS_API_KEY) {
      return res.status(503).json({
        error: "ElevenLabs API não configurada",
      });
    }

    const { voiceId } = req.params;
    const voice = await getVoiceInfo(voiceId);

    if (!voice) {
      return res.status(404).json({ error: "Voz não encontrada" });
    }

    res.json(voice);
  } catch (error) {
    console.error("Erro ao buscar voz:", error);
    res.status(500).json({ error: "Erro ao buscar informações da voz" });
  }
});

export default router;


import express from "express";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import { generateElevenLabsAudio } from "../services/elevenlabs";
import { saveAudioFile } from "../services/storage";
import { generateMockTrack } from "../mock/data";

const router = express.Router();

// Prisma Client e OpenAI condicionais - só carregam se não estiver em modo mock
let prisma: any = null;
let openai: any = null;
const MOCK_MODE = process.env.MOCK_MODE === "true";

if (!MOCK_MODE) {
  try {
    const { PrismaClient } = require("@prisma/client");
    prisma = new PrismaClient();
    
    const OpenAI = require("openai");
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  } catch (error) {
    console.warn("Dependências não encontradas. Execute 'npm install' e 'npm run prisma:generate'");
  }
}

/**
 * Gera áudio musical usando ElevenLabs
 * O prompt refinado é convertido em uma descrição narrativa que será sintetizada
 */
async function generateMusicAudio(
  refinedPrompt: string,
  originalPrompt: string
): Promise<{
  audioUrl: string;
  duration: number;
}> {
  try {
    // Se ElevenLabs não estiver configurado, retorna placeholder
    if (!process.env.ELEVENLABS_API_KEY) {
      console.warn("ELEVENLABS_API_KEY não configurada, usando placeholder");
      return {
        audioUrl: "https://example.com/placeholder-audio.mp3",
        duration: 120,
      };
    }

    // Criar um texto descritivo para síntese de voz
    // Em um caso real, você pode querer usar o prompt refinado diretamente
    // ou criar uma narrativa musical
    const textToSynthesize = `Uma composição musical inspirada em: ${refinedPrompt}. Esta peça combina elementos sonoros harmoniosos e melódicos.`;

    // Gerar áudio com ElevenLabs
    const audioBuffer = await generateElevenLabsAudio({
      text: textToSynthesize,
      voiceId: process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM",
      modelId: process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2",
    });

    // Salvar arquivo de áudio
    const timestamp = Date.now();
    const filename = `audio_${timestamp}.mp3`;
    const audioUrl = await saveAudioFile(audioBuffer, filename);

    // Estimar duração (aproximada, baseada no tamanho do buffer)
    // Em produção, use uma biblioteca para obter duração real
    const estimatedDuration = Math.ceil(audioBuffer.length / 16000); // Aproximação

    return {
      audioUrl,
      duration: estimatedDuration,
    };
  } catch (error) {
    console.error("Erro ao gerar áudio com ElevenLabs:", error);
    // Fallback para placeholder em caso de erro
    return {
      audioUrl: "https://example.com/placeholder-audio.mp3",
      duration: 120,
    };
  }
}

router.post("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.userId;

    if (!prompt || !userId) {
      return res
        .status(400)
        .json({ error: "Prompt e autenticação são obrigatórios" });
    }

    // Modo mock - retorna dados fictícios sem usar banco/APIs
    if (MOCK_MODE) {
      console.log("🔧 [MOCK MODE] Gerando música mockada (sem banco/APIs)");
      
      // Simular delay de processamento
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const mockTrack = generateMockTrack(prompt);
      
      return res.json({
        trackId: mockTrack.id,
        previewUrl: mockTrack.previewUrl,
        title: mockTrack.title,
      });
    }

    // Refinar prompt com GPT-4
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content:
            "Você é um especialista em música. Reformule prompts de usuários para criar descrições detalhadas e técnicas para geração musical por IA. Seja específico sobre gênero, estilo, instrumentos, tempo, atmosfera e duração.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 300,
    });

    const refinedText = completion.choices[0].message.content || prompt;

    // Criar prompt no banco
    const promptRecord = await prisma.prompt.create({
      data: {
        userId,
        originalText: prompt,
        refinedText,
      },
    });

    // Gerar música com ElevenLabs
    const { audioUrl, duration } = await generateMusicAudio(
      refinedText,
      prompt
    );

    // Criar track
    const track = await prisma.track.create({
      data: {
        promptId: promptRecord.id,
        title: `Música gerada - ${new Date().toLocaleDateString("pt-BR")}`,
        audioUrl,
        duration,
      },
    });

    res.json({
      trackId: track.id,
      previewUrl: audioUrl,
      title: track.title,
    });
  } catch (error) {
    console.error("Erro ao gerar música:", error);
    res.status(500).json({ error: "Erro ao gerar música" });
  }
});

export default router;


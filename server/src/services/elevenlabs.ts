// Importação condicional - funciona mesmo sem o pacote instalado no modo mock
let ElevenLabsClient: any;
let elevenlabs: any;

try {
  const elevenlabsModule = require("elevenlabs");
  ElevenLabsClient = elevenlabsModule.ElevenLabsClient || elevenlabsModule.default;

  if (ElevenLabsClient && process.env.ELEVENLABS_API_KEY) {
    elevenlabs = new ElevenLabsClient({
      apiKey: process.env.ELEVENLABS_API_KEY,
    });
  }
} catch (error) {
  console.warn("Pacote ElevenLabs não encontrado. Instale com: npm install elevenlabs");
}

export interface ElevenLabsAudioOptions {
  text: string;
  voiceId?: string;
  modelId?: string;
  voiceSettings?: {
    stability?: number;
    similarityBoost?: number;
    style?: number;
    useSpeakerBoost?: boolean;
  };
}

/**
 * Gera áudio usando a API do ElevenLabs
 * @param options Opções para geração de áudio
 * @returns Buffer do áudio gerado
 */
export async function generateElevenLabsAudio(
  options: ElevenLabsAudioOptions
): Promise<Buffer> {
  try {
    if (!elevenlabs) {
      throw new Error("ElevenLabs não inicializado. Configure ELEVENLABS_API_KEY.");
    }

    const voiceId = options.voiceId || "21m00Tcm4TlvDq8ikWAM"; // Voz padrão

    const audio = await elevenlabs.textToSpeech.convert(voiceId, {
      text: options.text,
      model_id: options.modelId || "eleven_multilingual_v2",
      voice_settings: options.voiceSettings || {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.0,
        use_speaker_boost: true,
      },
    });

    // Converter o stream de áudio para Buffer
    const chunks: Uint8Array[] = [];
    for await (const chunk of audio) {
      chunks.push(chunk);
    }

    return Buffer.concat(chunks);
  } catch (error) {
    console.error("Erro ao gerar áudio com ElevenLabs:", error);
    throw new Error("Falha ao gerar áudio com ElevenLabs");
  }
}

/**
 * Lista vozes disponíveis no ElevenLabs
 */
export async function getAvailableVoices() {
  try {
    if (!elevenlabs) {
      return [];
    }
    const voices = await elevenlabs.voices.getAll();
    return voices.voices || [];
  } catch (error) {
    console.error("Erro ao buscar vozes:", error);
    return [];
  }
}

/**
 * Obtém informações de uma voz específica
 */
export async function getVoiceInfo(voiceId: string) {
  try {
    if (!elevenlabs) {
      return null;
    }
    const voice = await elevenlabs.voices.get(voiceId);
    return voice;
  } catch (error) {
    console.error("Erro ao buscar voz:", error);
    return null;
  }
}


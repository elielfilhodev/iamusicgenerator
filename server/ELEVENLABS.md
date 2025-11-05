# 🎙️ Integração ElevenLabs

Este documento descreve como a integração com a API do ElevenLabs funciona no projeto.

## 📦 Instalação

A biblioteca oficial do ElevenLabs já está incluída no `package.json`:

```bash
cd server
npm install
```

## 🔑 Configuração

Adicione as seguintes variáveis de ambiente no arquivo `.env` do servidor:

```env
ELEVENLABS_API_KEY="sua-api-key-aqui"
ELEVENLABS_VOICE_ID="21m00Tcm4TlvDq8ikWAM"  # Opcional
ELEVENLABS_MODEL_ID="eleven_multilingual_v2"  # Opcional
```

## 🎯 Funcionalidades

### 1. Geração de Áudio

A função `generateElevenLabsAudio` em `server/src/services/elevenlabs.ts` gera áudio a partir de texto.

**Uso:**
```typescript
import { generateElevenLabsAudio } from "../services/elevenlabs";

const audioBuffer = await generateElevenLabsAudio({
  text: "Seu texto aqui",
  voiceId: "21m00Tcm4TlvDq8ikWAM", // Opcional
  modelId: "eleven_multilingual_v2", // Opcional
  voiceSettings: {
    stability: 0.5,
    similarity_boost: 0.75, // Note: snake_case
    style: 0.0,
    use_speaker_boost: true, // Note: snake_case
  },
});
```

**Nota:** A biblioteca usa `snake_case` para os parâmetros `voice_settings`.

### 2. Listar Vozes Disponíveis

**Endpoint:** `GET /api/voices`

**Resposta:**
```json
[
  {
    "voice_id": "21m00Tcm4TlvDq8ikWAM",
    "name": "Rachel",
    "category": "premade",
    ...
  }
]
```

### 3. Obter Informações de uma Voz

**Endpoint:** `GET /api/voices/:voiceId`

**Resposta:**
```json
{
  "voice_id": "21m00Tcm4TlvDq8ikWAM",
  "name": "Rachel",
  "category": "premade",
  "description": "...",
  ...
}
```

## 🔄 Fluxo de Geração

1. **Usuário envia prompt** → Frontend (`/generate`)
2. **Backend refina prompt** → OpenAI GPT-4
3. **Backend gera áudio** → ElevenLabs API
4. **Backend salva arquivo** → Sistema de arquivos local (ou Cloudflare R2)
5. **Backend retorna URL** → Frontend exibe player

## 📝 Modelos Disponíveis

- `eleven_multilingual_v2` - Multilíngue (recomendado)
- `eleven_monolingual_v1` - Inglês apenas
- `eleven_turbo_v2` - Mais rápido, qualidade menor

## 🎭 Vozes Recomendadas

- `21m00Tcm4TlvDq8ikWAM` - Rachel (voz feminina, padrão)
- `EXAVITQu4vr4xnSDxMaL` - Bella (voz feminina)
- `ErXwobaYiN019PkySvjV` - Antoni (voz masculina)
- `MF3mGyEYCl7XYWbV9V6O` - Elli (voz feminina)

Para ver todas as vozes disponíveis, use o endpoint `/api/voices`.

## ⚙️ Configurações de Voz

```typescript
voiceSettings: {
  stability: 0.0 - 1.0,           // Estabilidade da voz
  similarity_boost: 0.0 - 1.0,    // Similaridade com a voz original (snake_case)
  style: 0.0 - 1.0,               // Estilo expressivo
  use_speaker_boost: boolean,      // Melhorar qualidade do áudio (snake_case)
}
```

## 🚨 Tratamento de Erros

A integração inclui tratamento de erros:

- Se a API key não estiver configurada, retorna um placeholder
- Se houver erro na geração, faz fallback para placeholder
- Logs de erro são registrados no console do servidor

## 📚 Recursos Adicionais

- [Documentação ElevenLabs](https://docs.elevenlabs.io)
- [API Reference](https://docs.elevenlabs.io/api-reference)
- [Node.js SDK](https://github.com/elevenlabs/elevenlabs-js)

## 🔐 Segurança

- **Nunca** commite a API key no repositório
- Use variáveis de ambiente para todas as credenciais
- Em produção, considere usar um serviço de gerenciamento de secrets

## 💡 Dicas

1. **Otimização de Custos:** Use modelos mais baratos para testes
2. **Qualidade:** Ajuste `stability` e `similarityBoost` para melhor qualidade
3. **Multilíngue:** Use `eleven_multilingual_v2` para suporte a português
4. **Cache:** Considere implementar cache para áudios gerados anteriormente


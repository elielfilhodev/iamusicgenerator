# 🚀 Guia de Setup Rápido

Este guia te ajudará a configurar o projeto do zero.

## 📦 Passo 1: Instalar Dependências

```bash
# Na raiz do projeto
npm install

# No diretório server
cd server
npm install
cd ..
```

## 🗄️ Passo 2: Configurar Banco de Dados

### Opção A: NeonDB (Recomendado - Gratuito)

1. Acesse [NeonDB](https://neon.tech)
2. Crie uma conta gratuita
3. Crie um novo projeto
4. Copie a connection string (formato: `postgresql://user:password@host/database?sslmode=require`)

### Opção B: PostgreSQL Local

1. Instale PostgreSQL localmente
2. Crie um banco de dados:
```sql
CREATE DATABASE geradormusica;
```

## 🔐 Passo 3: Configurar Variáveis de Ambiente

### Frontend (.env na raiz)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=seu-secret-aqui
```

### Backend (server/.env)
```env
# Database
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"

# JWT
JWT_SECRET="seu-jwt-secret-super-seguro"

# OpenAI
OPENAI_API_KEY="sk-..."

# ElevenLabs
ELEVENLABS_API_KEY="..."
ELEVENLABS_VOICE_ID="21m00Tcm4TlvDq8ikWAM"
ELEVENLABS_MODEL_ID="eleven_multilingual_v2"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Frontend URL
FRONTEND_URL="http://localhost:3000"
```

## 🎨 Passo 4: Configurar APIs Externas

### OpenAI
1. Acesse [OpenAI Platform](https://platform.openai.com)
2. Crie uma API key
3. Adicione no `.env`: `OPENAI_API_KEY=sk-...`

### ElevenLabs
1. Acesse [ElevenLabs](https://elevenlabs.io)
2. Crie uma conta e gere uma API key
3. Adicione no `.env`:
   - `ELEVENLABS_API_KEY=...`
   - `ELEVENLABS_VOICE_ID=...` (opcional, use a voz padrão se não especificar)
   - `ELEVENLABS_MODEL_ID=...` (opcional, use o modelo padrão se não especificar)
4. Para ver vozes disponíveis, acesse o endpoint `/api/voices` após iniciar o servidor

### Stripe
1. Acesse [Stripe Dashboard](https://dashboard.stripe.com)
2. Vá em "Developers" > "API keys"
3. Copie as chaves de teste
4. Para webhook (em produção):
   - Configure um endpoint em `https://seu-backend.com/api/payment/webhook`
   - Copie o webhook secret

## 🗄️ Passo 5: Configurar Prisma

```bash
cd server

# Gerar cliente Prisma
npm run prisma:generate

# Criar migrações
npm run prisma:migrate

# (Opcional) Abrir Prisma Studio para visualizar dados
npm run prisma:studio
```

## 🚀 Passo 6: Iniciar Servidores

### Terminal 1 - Frontend
```bash
npm run dev
```

### Terminal 2 - Backend
```bash
npm run server:dev
```

Acesse:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## ✅ Testando a Aplicação

1. Acesse http://localhost:3000
2. Clique em "Começar" ou "Entrar"
3. Crie uma conta ou faça login
4. Vá em "Gerar Música"
5. Digite um prompt (ex: "Uma música eletrônica animada")
6. Aguarde a geração (atualmente retorna placeholder)
7. Teste o player de áudio

## 🔧 Troubleshooting

### Erro de conexão com banco
- Verifique se a `DATABASE_URL` está correta
- Certifique-se de que o banco está acessível
- Para NeonDB, verifique se o SSL está habilitado

### Erro de autenticação
- Verifique se `JWT_SECRET` está configurado
- Certifique-se de que o backend está rodando

### Erro ao gerar música
- Verifique se `OPENAI_API_KEY` está configurada
- Confira os logs do backend para mais detalhes

### Porta já em uso
- Altere a porta no `.env` ou no código
- Ou pare o processo que está usando a porta

## 📝 Próximos Passos

1. **Integrar API de Geração Musical Real**
   - Substitua a função `generateMusicAudio` em `server/src/routes/generate.ts`
   - Integre com Mubert, Suno ou outra API

2. **Configurar Cloudflare R2**
   - Para armazenar arquivos de áudio
   - Configure upload de arquivos

3. **Deploy**
   - Frontend: Vercel
   - Backend: Railway ou Render
   - Banco: NeonDB (já configurado)

## 🎯 Estrutura de Pastas

```
geradormusica/
├── app/              # Next.js App Router
├── components/       # Componentes React
├── lib/             # Utilitários
├── server/          # Backend Express
│   ├── src/
│   │   ├── routes/  # Rotas da API
│   │   └── middleware/
│   └── prisma/      # Schema do banco
└── types/           # Tipos TypeScript
```

## 📚 Documentação Adicional

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Stripe Docs](https://stripe.com/docs)
- [OpenAI Docs](https://platform.openai.com/docs)


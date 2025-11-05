# 🎵 Gerador de Músicas com IA

Aplicação web minimalista e profissional para gerar músicas personalizadas usando inteligência artificial.

## 🚀 Tecnologias

### Frontend

- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **ShadCN UI** - Componentes UI
- **NextAuth** - Autenticação JWT
- **TanStack Query** - Gerenciamento de estado de servidor

### Backend

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma ORM** - Gerenciamento de banco de dados
- **PostgreSQL** - Banco de dados (NeonDB)
- **Stripe** - Pagamentos
- **OpenAI** - Refinamento de prompts
- **ElevenLabs** - Geração de áudio com síntese de voz

## 📋 Pré-requisitos

- Node.js 18+ instalado
- PostgreSQL (ou conta NeonDB)
- Contas nas APIs:
  - OpenAI (para GPT-4)
  - ElevenLabs (para geração de áudio)
  - Stripe (para pagamentos)
  - Cloudflare R2 (opcional, para storage)

## 🔧 Instalação

### 1. Clone o repositório

```bash
git clone <seu-repositorio>
cd geradormusica
```

### 2. Instale as dependências

```bash
# Instalar dependências do frontend
npm install

# Instalar dependências do backend
cd server
npm install
cd ..
```

### 3. Configure as variáveis de ambiente

Copie o arquivo `.env.example` para `.env` na raiz e preencha com suas credenciais:

```bash
cp .env.example .env
```

No diretório `server`, também crie um `.env` com as mesmas variáveis:

```bash
cd server
cp ../.env.example .env
cd ..
```

### 4. Configure o banco de dados

```bash
cd server

# Gerar cliente Prisma
npm run prisma:generate

# Executar migrações
npm run prisma:migrate
```

### 5. Inicie os servidores

**Terminal 1 - Frontend:**

```bash
npm run dev
```

**Terminal 2 - Backend:**

```bash
npm run server:dev
```

A aplicação estará disponível em:

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 📁 Estrutura do Projeto

```
geradormusica/
├── app/                    # App Router do Next.js
│   ├── api/               # Rotas de API (NextAuth)
│   ├── generate/          # Página de geração
│   ├── library/           # Biblioteca de músicas
│   ├── profile/           # Perfil do usuário
│   └── layout.tsx         # Layout principal
├── components/            # Componentes React
│   ├── ui/               # Componentes ShadCN
│   ├── AudioPlayer.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/                   # Utilitários
│   ├── api.ts            # Cliente Axios
│   └── utils.ts          # Funções auxiliares
├── server/                # Backend Express
│   ├── src/
│   │   ├── routes/       # Rotas da API
│   │   ├── services/     # Serviços (ElevenLabs, Storage)
│   │   ├── middleware/   # Middlewares
│   │   └── index.ts      # Entry point
│   └── prisma/
│       └── schema.prisma # Schema do banco
└── package.json
```

## 🎯 Funcionalidades

- ✅ Geração de músicas com IA
- ✅ Refinamento de prompts com GPT-4
- ✅ Autenticação de usuários (JWT)
- ✅ Biblioteca de músicas geradas
- ✅ Sistema de pagamento com Stripe
- ✅ Player de áudio integrado
- ✅ Interface responsiva e moderna

## 🔌 Integrações Necessárias

### OpenAI

1. Crie uma conta em [OpenAI](https://platform.openai.com)
2. Gere uma API key
3. Adicione no `.env`: `OPENAI_API_KEY=sk-...`

### ElevenLabs

1. Crie uma conta em [ElevenLabs](https://elevenlabs.io)
2. Gere uma API key no dashboard
3. Adicione no `.env`:
   - `ELEVENLABS_API_KEY=...`
   - `ELEVENLABS_VOICE_ID=21m00Tcm4TlvDq8ikWAM` (opcional, voz padrão)
   - `ELEVENLABS_MODEL_ID=eleven_multilingual_v2` (opcional, modelo padrão)
4. Para listar vozes disponíveis, use o endpoint `GET /api/voices`

### Stripe

1. Crie uma conta em [Stripe](https://stripe.com)
2. Obtenha as chaves de API (teste)
3. Adicione no `.env`:
   - `STRIPE_SECRET_KEY=sk_test_...`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...`
   - `STRIPE_WEBHOOK_SECRET=whsec_...` (para webhooks)

### NeonDB (PostgreSQL)

1. Crie uma conta em [NeonDB](https://neon.tech)
2. Crie um banco de dados
3. Copie a connection string
4. Adicione no `.env`: `DATABASE_URL=postgresql://...`

### Cloudflare R2 (Opcional)

Para armazenar arquivos de áudio:

1. Crie uma conta em [Cloudflare](https://cloudflare.com)
2. Configure um bucket R2
3. Adicione as credenciais no `.env`

## 🚧 TODO / Melhorias Futuras

- [x] Integração com ElevenLabs para geração de áudio
- [ ] Integração com API de geração musical (Mubert/Suno)
- [ ] Upload de arquivos para Cloudflare R2
- [ ] Preview de músicas antes de comprar
- [ ] Sistema de créditos/premium
- [ ] Edição de músicas geradas
- [ ] Exportação em diferentes formatos
- [ ] Dashboard de analytics

## 📝 Scripts Disponíveis

### Frontend

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run start` - Inicia servidor de produção
- `npm run lint` - Executa ESLint

### Backend

- `npm run server:dev` - Inicia servidor de desenvolvimento
- `npm run server:build` - Build para produção
- `npm run server:start` - Inicia servidor de produção
- `npm run prisma:generate` - Gera cliente Prisma
- `npm run prisma:migrate` - Executa migrações
- `npm run prisma:studio` - Abre Prisma Studio

## 🎨 Design

O design foi pensado para ser minimalista, limpo e profissional, com foco na experiência do usuário. A interface é totalmente responsiva e funciona perfeitamente em dispositivos móveis.

## 🔧 Modo Mock (Testar sem Banco de Dados)

Para testar o dashboard sem configurar banco de dados ou APIs, você pode usar o **Modo Mock**:

1. Adicione no `server/.env`:

```env
MOCK_MODE=true
```

2. Inicie o servidor normalmente

3. Faça login com **qualquer email/senha** (será aceito no modo mock)

4. Você verá dados mockados:
   - 5 músicas na biblioteca
   - Dados do perfil mockados
   - Geração de música simulada (sem APIs)

**Veja mais detalhes em:** [`MOCK_MODE.md`](./MOCK_MODE.md)

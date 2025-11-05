# 🔧 Troubleshooting - Erro de Autenticação

## Erro: "Failed to execute 'json' on 'Response': Unexpected end of JSON input"

Este erro geralmente acontece quando o NextAuth não consegue fazer uma requisição válida ao backend.

### ✅ Checklist de Verificação

#### 1. Backend está rodando?

Verifique se o servidor backend está rodando:

```bash
cd server
npm run dev
```

Você deve ver:

```
Server running on port 3001
```

#### 2. Variáveis de ambiente configuradas?

**Frontend (raiz do projeto):**
Crie um arquivo `.env.local` na raiz do projeto com:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=seu-secret-aqui
```

**Backend (server/.env):**

```env
MOCK_MODE=true
JWT_SECRET=your-secret-key
PORT=3001
```

#### 3. Teste a conexão do backend

Abra no navegador ou use curl:

```bash
curl http://localhost:3001/health
```

Deve retornar:

```json
{ "status": "ok" }
```

#### 4. Teste o endpoint de login

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@teste.com","password":"123456"}'
```

No modo mock, deve retornar:

```json
{
  "token": "...",
  "user": {
    "id": "mock-user-123",
    "name": "Usuário Teste",
    "email": "teste@exemplo.com"
  }
}
```

### 🔍 Verificações Adicionais

#### Console do Navegador

Abra o DevTools (F12) e verifique:

- **Console**: Procure por erros de conexão
- **Network**: Verifique se a requisição para `/api/auth/login` está sendo feita
- **Network**: Verifique o status da resposta (deve ser 200)

#### Console do Backend

Verifique se aparecem mensagens como:

- `🔧 [MOCK MODE] Login mockado aceito`
- Erros de conexão ou parsing

#### Console do Frontend (Next.js)

Verifique se há erros relacionados a:

- `NEXT_PUBLIC_API_URL` não definido
- Timeout de conexão
- CORS bloqueando

### 🛠️ Soluções Comuns

#### Problema: Backend não responde

**Solução:**

1. Verifique se o backend está rodando na porta 3001
2. Verifique se há outro processo usando a porta:
   ```bash
   netstat -ano | findstr :3001
   ```
3. Pare o processo ou mude a porta no `.env`

#### Problema: CORS bloqueando

**Solução:**
O CORS já está configurado no backend. Se ainda houver problemas, adicione no `server/src/index.ts`:

```typescript
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
```

#### Problema: Variável de ambiente não carregada

**Solução:**

1. Reinicie o servidor Next.js após mudar `.env.local`
2. Certifique-se de que o arquivo está na raiz do projeto (não em `app/`)
3. Use `NEXT_PUBLIC_` para variáveis que precisam estar no cliente

#### Problema: Modo mock não funciona

**Solução:**

1. Verifique se `MOCK_MODE=true` está no `server/.env`
2. Reinicie o servidor backend
3. Verifique os logs para confirmar que o modo mock está ativo

### 📝 Debug Avançado

#### Adicionar logs no NextAuth

O arquivo `app/api/auth/[...nextauth]/route.ts` já tem logs melhorados. Verifique o console do servidor Next.js para ver:

- URL do backend sendo usada
- Erros de conexão
- Respostas inválidas

#### Testar endpoint diretamente

Use Postman ou curl para testar o backend diretamente:

```bash
# Health check
curl http://localhost:3001/health

# Login (modo mock)
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"qualquer@email.com","password":"qualquer"}'
```

### 🆘 Ainda não funciona?

1. **Limpe o cache do Next.js:**

   ```bash
   rm -rf .next
   npm run dev
   ```

2. **Verifique as portas:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001

3. **Verifique os logs:**
   - Console do backend
   - Console do frontend (Next.js)
   - Console do navegador (F12)

4. **Teste em modo mock:**
   - Certifique-se de que `MOCK_MODE=true` no `server/.env`
   - Reinicie o backend
   - Tente fazer login com qualquer email/senha

### 📞 Informações para Reportar Bug

Se o problema persistir, inclua:

- Mensagens de erro completas
- Logs do backend
- Logs do frontend
- Status das requisições no Network tab
- Versão do Node.js (`node --version`)
- Sistema operacional

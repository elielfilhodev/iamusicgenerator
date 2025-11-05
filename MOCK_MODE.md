# 🔧 Modo Mock - Testar sem Banco de Dados

Este guia explica como usar o **Modo Mock** para testar o dashboard e a interface sem precisar configurar banco de dados ou APIs externas.

## 🚀 Como Ativar

### 1. Adicione a variável de ambiente

No arquivo `server/.env`, adicione:

```env
MOCK_MODE=true
```

### 2. Inicie o servidor

```bash
cd server
npm run dev
```

Você verá mensagens como:
```
🔧 [MOCK MODE] Retornando tracks mockados
🔧 [MOCK MODE] Retornando dados do usuário mockado
```

## ✅ O que funciona no Modo Mock

### Autenticação
- ✅ **Login**: Aceita qualquer email/senha
- ✅ **Registro**: Retorna usuário mockado sem criar no banco
- ✅ **Sessão**: Funciona normalmente com NextAuth

### Dashboard
- ✅ **Biblioteca**: Mostra 5 músicas mockadas
- ✅ **Perfil**: Mostra dados do usuário mockado
- ✅ **Geração**: Simula geração de música (sem APIs)

### Dados Mockados

**Usuário:**
- Nome: "Usuário Teste"
- Email: "teste@exemplo.com"
- Músicas geradas: 5
- Músicas compradas: 2

**Músicas na Biblioteca:**
1. Música Eletrônica Animada (paga)
2. Jazz Suave para Relaxar (pendente)
3. Rock Energético (paga)
4. Música Clássica Orquestral (pendente)
5. Hip Hop Moderno (pendente)

## 🎯 Como Testar

### 1. Fazer Login

1. Acesse `http://localhost:3000`
2. Clique em "Entrar"
3. Digite **qualquer email e senha**
4. Clique em "Entrar"

✅ No modo mock, qualquer credencial será aceita!

### 2. Ver a Biblioteca

1. Após login, vá em "Biblioteca"
2. Você verá 5 músicas mockadas
3. Algumas têm botão "Baixar" (pagas)
4. Outras têm botão "Comprar para Baixar" (pendentes)

### 3. Ver o Perfil

1. Clique em "Perfil"
2. Veja as estatísticas mockadas:
   - Músicas Geradas: 5
   - Músicas Compradas: 2

### 4. Gerar uma Música

1. Vá em "Gerar Música"
2. Digite qualquer prompt (ex: "Uma música eletrônica")
3. Clique em "Gerar Música"
4. Aguarde ~1.5 segundos (simulação)
5. Você verá um player de áudio mockado

## 🔄 Desativar Modo Mock

Para voltar ao modo normal (com banco de dados):

1. Remova ou comente a linha no `server/.env`:
```env
# MOCK_MODE=true
```

Ou:

```env
MOCK_MODE=false
```

2. Reinicie o servidor

## 📝 Notas Importantes

- ⚠️ **Nenhum dado é salvo no banco** quando o modo mock está ativo
- ⚠️ **Nenhuma API externa é chamada** (OpenAI, ElevenLabs, Stripe)
- ✅ **Perfeito para desenvolvimento** e testes de UI
- ✅ **Não precisa configurar** banco de dados ou APIs
- ✅ **Dados são sempre os mesmos** (mockados)

## 🎨 Personalizar Dados Mockados

Se quiser alterar os dados mockados, edite o arquivo:

`server/src/mock/data.ts`

Você pode modificar:
- Nome e email do usuário
- Lista de músicas
- Status de pagamento
- URLs de áudio

## 🐛 Troubleshooting

### Erro de autenticação
- Certifique-se de que `MOCK_MODE=true` está no `server/.env`
- Reinicie o servidor após mudar

### Dados não aparecem
- Verifique o console do servidor para ver mensagens `[MOCK MODE]`
- Certifique-se de estar logado

### Quer usar banco real
- Desative o modo mock (`MOCK_MODE=false`)
- Configure o banco de dados normalmente
- Reinicie o servidor


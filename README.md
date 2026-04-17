# Necessary Logística Pro Neon (versão limpa)

Esta versão está sem senha do banco no código.

## O que foi mantido
- layout atual
- fretes, clientes, motoristas e financeiro
- valor do motorista no frete
- relatórios com filtro por data, motorista e cliente
- PDF por cliente sem valor do motorista
- PDF por motorista com valor do motorista
- PWA
- backend em Netlify Functions + Neon

## Antes de publicar
1. No Neon, rode o SQL de `schema.sql`.
2. No Netlify, crie a variável de ambiente:
   - `DATABASE_URL`
3. Publique por Git ou Netlify CLI.

## Deploy por Git
- envie esta pasta para um repositório Git
- conecte o repositório ao Netlify
- adicione `DATABASE_URL` em Site configuration > Environment variables
- faça o deploy

## Deploy por Netlify CLI
```bash
npm install
netlify login
netlify link
netlify env:set DATABASE_URL "SUA_CONNECTION_STRING"
netlify deploy --build
netlify deploy --prod --build
```

## Teste
Depois de publicar:
- abra o app
- login: `admin` / `admin123`
- vá em **Nuvem**
- clique em **Testar conexão**
- depois em **Enviar banco para Neon**

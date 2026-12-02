# Colônia Gamer 2026 — Tio André (Atividades Infantis)

Aplicação web mobile-first com **Área das Famílias** e **Painel Administrativo**, utilizando **Netlify Functions + Netlify Blobs** para persistência compartilhada em nuvem entre dispositivos.

## Credenciais iniciais
- **Senha única das famílias:** `GAMER2026` (editável pelo painel admin)
- **Senha do Painel Administrativo:** `TIOANDRE2026` (editável na aba Configurações ou via variável de ambiente `ADMIN_PASSWORD`)

## Como publicar no Netlify (sem gastar créditos do Netlify Agent)
1. Extraia este arquivo `.zip` em uma pasta no seu computador.
2. Suba os arquivos para um repositório no **GitHub** (ou publique via `netlify deploy --prod` usando o Netlify CLI, rodando `npm install` antes).
3. No painel do Netlify, conecte o repositório do GitHub:
   - **Publish directory:** `public`
   - **Functions directory:** `netlify/functions`
4. Pronto! O Netlify instala `@netlify/blobs` automaticamente e ativa todas as rotas `/api/*`.

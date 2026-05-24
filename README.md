# Marketing Skills Dashboard

Dashboard web + API para 41 AI marketing skills e 64+ tool integrations.

## Features

- Dashboard visual com todos os 41 skills organizados por categoria
- Paginas de detalhe de cada skill com conteudo completo e referencias
- Registry de 64+ ferramentas de marketing (APIs, CLIs, MCP Servers, SDKs)
- API REST para acessar skills e tools programaticamente

## API Endpoints

- `GET /api/skills` - Lista todos os skills
- `GET /api/skills/[slug]` - Detalhes de um skill
- `GET /api/tools` - Lista todas as ferramentas  
- `GET /api/tools/[name]` - Detalhes de uma ferramenta

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Vercel Deploy

## Development

```bash
npm install
npm run dev
```

## Deploy

Conecte o repositorio ao Vercel para deploy automatico.

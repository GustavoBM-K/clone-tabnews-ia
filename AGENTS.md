# clone-tabnews-ia

Implementação do [TabNews](https://www.tabnews.com.br) desenvolvida durante o curso [curso.dev](https://curso.dev/), utilizando agentes de IA.

## Comandos

- `npm run dev` — servidor de desenvolvimento (porta 3000)
- `npm run build` — build de produção
- `npm start` — serve o build de produção
- `npm run services:up` — sobe o Postgres local no Docker (`infra/compose.yaml`, credenciais em `.env.development`)
- `npm run services:stop` / `npm run services:down` — para / remove o contêiner do Postgres
- `npm test` — sobe o banco, faz o build e roda os testes com Vitest

## Regras

- **Toda rota precisa de um teste E2E.** O teste acessa o servidor de verdade (via `fetch` em `inject("urlBase")`) e o banco de dados de verdade, sem mocks. Os testes ficam em `tests/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/api/v1/status/get.test.js`).

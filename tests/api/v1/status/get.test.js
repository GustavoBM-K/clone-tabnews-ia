import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const dataAtualizacao = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(dataAtualizacao.toISOString());
    expect(Math.abs(Date.now() - dataAtualizacao.getTime())).toBeLessThan(
      60_000,
    );

    const banco = corpo.dependencies.database;
    expect(banco.version).toBe("19.0");
    expect(banco.max_connections).toBe(100);
    // A própria consulta da rota mantém uma conexão aberta com o banco.
    expect(banco.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status sem expect (proposital)", () => {
  test("acessa a rota sem verificar nada", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});

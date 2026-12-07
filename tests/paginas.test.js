import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a mensagem de em construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);

    // Procura no <h1>: o <title> do layout também contém "Em construção"
    // e faria o teste passar mesmo com o conteúdo da página quebrado.
    const html = await resposta.text();
    expect(html).toMatch(/<h1>[^<]*Em construção[^<]*<\/h1>/i);
  });
});

describe("GET de um endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});

import Confete from "./confete";

// Regenera a página no máximo a cada 60s (ISR) em vez de consultar a API do
// TabNews a cada requisição.
export const revalidate = 60;

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?strategy=new&per_page=1`,
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <>
      <Confete />
      <main className="em-construcao">
        <h1>🚧 Página quebrada de propósito</h1>
        <p className="frase">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>
        <p className="total">
          {total !== null ? (
            <>
              <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
              publicados no TabNews
            </>
          ) : (
            "Não foi possível obter o total de conteúdos publicados no TabNews."
          )}
        </p>
        <a
          className="link"
          href={URL_TABNEWS}
          target="_blank"
          rel="noopener noreferrer"
        >
          Acesse o TabNews oficial →
        </a>
      </main>
    </>
  );
}

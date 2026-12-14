import { spawn } from "node:child_process";
import { Client } from "pg";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

// `next start` roda em modo produção e não lê o .env.development sozinho.
// Carregamos aqui para que o servidor (que herda process.env) e a espera
// pelo banco usem as mesmas credenciais locais.
process.loadEnvFile(".env.development");

async function aguardarBanco(tentativas = 100) {
  for (let i = 0; i < tentativas; i++) {
    const cliente = new Client({
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });
    try {
      await cliente.connect();
      await cliente.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    } finally {
      await cliente.end().catch(() => {});
    }
  }
  throw new Error(
    "Banco de dados não respondeu a tempo (rodou `npm run services:up`?)",
  );
}

async function aguardarServidor(servidor, tentativas = 100) {
  for (let i = 0; i < tentativas; i++) {
    if (servidor.exitCode !== null) {
      throw new Error(`Servidor encerrou com código ${servidor.exitCode}`);
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error("Servidor não respondeu a tempo");
}

export default async function setup({ provide }) {
  await aguardarBanco();

  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });

  // Mata o grupo de processos inteiro (npx + next) ao final dos testes.
  const desligar = () => {
    if (servidor.exitCode === null) {
      try {
        process.kill(-servidor.pid, "SIGTERM");
      } catch {}
    }
  };

  try {
    await aguardarServidor(servidor);
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligar;
}

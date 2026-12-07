import { spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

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

"use client";

import { useState } from "react";

const partes = [
  {
    trecho: "Chuvas de Arroz...",
    opcoes: ["Um chockiiiin em você", "Rosas de Buque"],
    correta: 0,
  },
  {
    trecho: "Deixa pra depois,",
    opcoes: ["pra quem merecer", "Que tu vai mooorreerr"],
    correta: 1,
  },
  {
    trecho: "Ai como eu queria teeerrr",
    opcoes: ["Umas alminhas pra vendeeerrr", "O cara certo pra você"],
    correta: 0,
  },
];

export default function Home() {
  const [atual, setAtual] = useState(0);
  const [certa, setCerta] = useState(null);
  const [errada, setErrada] = useState(null);
  const [errou, setErrou] = useState(false);

  const parte = partes[atual];
  const fim = atual === partes.length;

  function responder(i) {
    if (i === parte.correta) {
      setCerta(i);
      setErrou(false);
      setTimeout(() => {
        setCerta(null);
        setAtual(atual + 1);
      }, 1000);
    } else {
      setErrada(i);
      setErrou(true);
      setTimeout(() => setErrada(null), 600);
    }
  }

  return (
    <>
      <div className="deco teia" aria-hidden="true">🕸️</div>
      <div className="deco morcego m1" aria-hidden="true">🦇</div>
      <div className="deco morcego m2" aria-hidden="true">🦇</div>
      <div className="deco morcego m3" aria-hidden="true">🦇</div>
      <div className="deco fantasma" aria-hidden="true">👻</div>
      <div className="deco abobora-deco a1" aria-hidden="true">🎃</div>
      <div className="deco abobora-deco a2" aria-hidden="true">🎃</div>

      <main className="jogo">
        <h1>Qual é a Letra?</h1>
        <div className="progresso">{!fim && `Parte ${atual + 1} de ${partes.length}`}</div>
        <div className="letra">{fim ? "Parabéns Marilu! Você sabe a letra toda! 🦇🏆" : parte.trecho}</div>
        <div className="opcoes">
          {fim ? (
            <button onClick={() => setAtual(0)}>Jogar de novo</button>
          ) : (
            parte.opcoes.map((texto, i) => (
              <button
                key={`${atual}-${i}`}
                className={i === certa ? "certa" : i === errada ? "errada tremer" : ""}
                disabled={certa !== null}
                onClick={() => responder(i)}
              >
                {texto}
              </button>
            ))
          )}
        </div>
        <div className={`aviso ${certa !== null ? "acerto" : errou ? "erro" : ""}`}>
          {certa !== null ? "Acertou! 🎃" : errou ? "Errou! 💀 Tente de novo." : ""}
        </div>
      </main>
    </>
  );
}

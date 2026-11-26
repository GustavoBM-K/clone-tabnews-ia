"use client";

import { useEffect, useState } from "react";

export default function Confete() {
  const [Confetti, setConfetti] = useState(null);
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelado = false;
    // O confete é decorativo: a biblioteca fica fora do bundle inicial e só é
    // baixada quando o navegador estiver ocioso, depois da hidratação.
    const agendar = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1));
    const cancelarAgendamento = window.cancelIdleCallback ?? clearTimeout;
    const idOcioso = agendar(
      () => {
        import("react-confetti").then((modulo) => {
          if (!cancelado) setConfetti(() => modulo.default);
        });
      },
      { timeout: 1000 },
    );

    let quadro = 0;
    function atualizar() {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() =>
        setTamanho({ width: window.innerWidth, height: window.innerHeight }),
      );
    }
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => {
      cancelado = true;
      cancelarAgendamento(idOcioso);
      cancelAnimationFrame(quadro);
      window.removeEventListener("resize", atualizar);
    };
  }, [terminou]);

  if (terminou || !Confetti || !tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      // Desmonta o canvas de tela cheia e remove o listener quando a animação acaba.
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}

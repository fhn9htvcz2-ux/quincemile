import { useState } from "react";

const QUESTIONS = [
  {
    q: "¿Cuál es mi color favorito?",
    options: ["Lila", "Bordo", "Turquesa"],
    answer: 2,
  },
  {
    q: "¿Cuál es mi animal favorito?",
    options: ["Panda", "Jirafa", "Flamenco"],
    answer: 1,
  },
  {
    q: "¿Cuál es mi libro favorito?",
    options: ["Percy Jackson", "Harry Potter", "Los Juegos Del Hambre"],
    answer: 0,
  },
  {
    q: "¿Qué estación prefiero?",
    options: ["Invierno", "Primavera", "Verano"],
    answer: 2,
  },
  {
    q: "¿Cuál es mi viaje soñado?",
    options: ["París", "Londres", "Maldivas"],
    answer: 0,
  },
];

export function Trivia() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const reset = () => {
    setStarted(false);
    setStep(0);
    setScore(0);
    setPicked(null);
  };

  if (!started) {
    return (
      <button
        onClick={() => setStarted(true)}
        className="border border-champagne px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] text-champagne-deep transition-colors hover:bg-champagne/20"
      >
        Comenzar trivia
      </button>
    );
  }

  if (step >= QUESTIONS.length) {
    return (
      <div className="text-center">
        <p className="font-display text-3xl font-light text-foreground">
          {score} de {QUESTIONS.length}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {score === QUESTIONS.length ? "¡Me conocés perfecto!" : "Nos vemos en la fiesta para charlar más."}
        </p>
        <button
          onClick={reset}
          className="mt-6 border border-border px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] text-ink-soft transition-colors hover:bg-secondary"
        >
          Volver a intentar
        </button>
      </div>
    );
  }

  const current = QUESTIONS[step]!;

  return (
    <div className="w-full max-w-sm text-center">
      <p className="eyebrow">
        {step + 1} / {QUESTIONS.length}
      </p>
      <p className="mt-3 font-display text-2xl font-light text-foreground">{current.q}</p>
      <div className="mt-6 flex flex-col gap-2">
        {current.options.map((opt, i) => {
          const isPicked = picked === i;
          const correct = i === current.answer;
          const state =
            picked === null
              ? "border-border text-ink-soft hover:border-champagne"
              : correct
                ? "border-champagne bg-champagne/20 text-champagne-deep"
                : isPicked
                  ? "border-destructive/40 text-muted-foreground"
                  : "border-border/50 text-muted-foreground/60";
          return (
            <button
              key={opt}
              disabled={picked !== null}
              onClick={() => {
                setPicked(i);
                if (correct) setScore((s) => s + 1);
                setTimeout(() => {
                  setPicked(null);
                  setStep((s) => s + 1);
                }, 900);
              }}
              className={`border px-5 py-3 text-xs uppercase tracking-[0.18em] transition-colors ${state}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

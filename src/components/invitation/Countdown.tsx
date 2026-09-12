import { useEffect, useState } from "react";

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  return {
    dias: Math.floor(ms / 86400000),
    horas: Math.floor(ms / 3600000) % 24,
    minutos: Math.floor(ms / 60000) % 60,
    segundos: Math.floor(ms / 1000) % 60,
  };
}

const PLACEHOLDER = { dias: 0, horas: 0, minutos: 0, segundos: 0 };

export function Countdown({ target }: { target: Date }) {
  const [time, setTime] = useState(PLACEHOLDER);

  useEffect(() => {
    setTime(diff(target));
    const id = setInterval(() => setTime(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units: Array<[string, number]> = [
    ["Días", time.dias],
    ["Horas", time.horas],
    ["Minutos", time.minutos],
    ["Segundos", time.segundos],
  ];

  return (
    <div className="grid grid-cols-4 gap-px overflow-hidden border border-border/70 bg-border/70">
      {units.map(([label, value]) => (
        <div key={label} className="bg-background/80 px-1 py-5 text-center backdrop-blur-sm">
          <div className="font-display text-4xl font-light leading-none text-foreground tabular-nums">
            {String(value).padStart(2, "0")}
          </div>
          <div className="mt-2 text-[9px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

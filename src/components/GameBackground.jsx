import { useMemo } from 'react';

export default function GameBackground() {
  const gridLines = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i,
      position: (i / 12) * 100,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-dark via-[#0d1225] to-[#0a0e1a]" />

      <div className="absolute inset-0 opacity-[0.03]">
        {gridLines.map((line) => (
          <div
            key={`h-${line.id}`}
            className="absolute left-0 right-0 h-px bg-neon-cyan"
            style={{ top: `${line.position}%` }}
          />
        ))}
        {gridLines.map((line) => (
          <div
            key={`v-${line.id}`}
            className="absolute top-0 bottom-0 w-px bg-neon-cyan"
            style={{ left: `${line.position}%` }}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-neon-cyan/[0.03] to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-neon-purple/[0.03] to-transparent" />

      <div className="absolute top-[20%] left-[10%] w-64 h-64 rounded-full bg-neon-cyan/[0.02] blur-3xl" />
      <div className="absolute bottom-[30%] right-[10%] w-48 h-48 rounded-full bg-neon-pink/[0.02] blur-3xl" />
    </div>
  );
}

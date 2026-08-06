import { useMemo } from 'react';

function Particle({ delay, x, duration }) {
  return (
    <div
      className="absolute w-1 h-1 rounded-full bg-white/30"
      style={{
        left: `${x}%`,
        bottom: '-10px',
        animation: `star-float ${duration}s linear ${delay}s infinite`,
      }}
    />
  );
}

export default function StartScreen({ onStart, highScore }) {
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
    }));
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-dark overflow-hidden">
      <div className="absolute inset-0">
        {particles.map((p) => (
          <Particle key={p.id} x={p.x} delay={p.delay} duration={p.duration} />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 via-transparent to-neon-purple/5" />

      <div className="relative z-10 flex flex-col items-center gap-8 px-8">
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <h1 className="text-6xl font-outfit font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-purple animate-gradient-shift leading-tight">
              TAP
            </h1>
            <h1 className="text-5xl font-outfit font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow via-neon-orange to-neon-pink animate-gradient-shift leading-tight">
              TARGET
            </h1>
          </div>

          <p className="text-white/40 font-outfit text-sm tracking-[0.3em] uppercase mt-2">
            Toque nos alvos e acumule pontos
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 mt-4">
          <button
            id="start-button"
            onPointerDown={onStart}
            className="
              group relative px-16 py-5 rounded-2xl font-outfit font-bold text-xl
              bg-gradient-to-r from-neon-cyan to-neon-green text-surface-dark
              transition-all duration-300 active:scale-95
              shadow-[0_0_30px_rgba(0,240,255,0.3),0_0_60px_rgba(0,240,255,0.15)]
              hover:shadow-[0_0_40px_rgba(0,240,255,0.5),0_0_80px_rgba(0,240,255,0.25)]
            "
          >
            <span className="relative z-10 uppercase tracking-widest">Iniciar</span>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-cyan to-neon-green opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
          </button>

          {highScore > 0 && (
            <div className="glass-panel rounded-xl px-6 py-3 text-center">
              <span className="text-xs font-outfit font-semibold uppercase tracking-widest text-white/40 block mb-1">
                Recorde
              </span>
              <span className="text-2xl font-outfit font-black text-neon-yellow text-glow">
                {highScore.toLocaleString('pt-BR')}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col items-center gap-3 mt-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-[0_0_10px_#00f0ff]" />
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 shadow-[0_0_10px_#ff2d95]" />
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-violet-600 shadow-[0_0_10px_#b026ff]" />
          </div>
          <p className="text-white/30 font-outfit text-xs tracking-wider">
            60 segundos • Alvos coloridos • Combos
          </p>
        </div>
      </div>
    </div>
  );
}

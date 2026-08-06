import { useMemo } from 'react';

function Particle({ delay, x, duration }) {
  return (
    <div
      className="absolute w-1.5 h-1.5 rounded-full bg-neon-yellow/40"
      style={{
        left: `${x}%`,
        bottom: '-10px',
        animation: `star-float ${duration}s linear ${delay}s infinite`,
      }}
    />
  );
}

export default function EndScreen({ score, highScore, onRestart }) {
  const isNewRecord = score >= highScore && score > 0;

  const particles = useMemo(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 6,
    }));
  }, []);

  const getRank = (s) => {
    if (s >= 5000) return { label: 'LENDÁRIO', color: 'text-neon-yellow', emoji: '👑' };
    if (s >= 3000) return { label: 'MESTRE', color: 'text-neon-purple', emoji: '⭐' };
    if (s >= 1500) return { label: 'EXPERT', color: 'text-neon-cyan', emoji: '🎯' };
    if (s >= 500) return { label: 'BOM', color: 'text-neon-green', emoji: '✨' };
    return { label: 'INICIANTE', color: 'text-white/60', emoji: '🎮' };
  };

  const rank = getRank(score);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-dark overflow-hidden">
      <div className="absolute inset-0">
        {particles.map((p) => (
          <Particle key={p.id} x={p.x} delay={p.delay} duration={p.duration} />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-neon-pink/5 via-transparent to-neon-cyan/5" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-8 max-w-md w-full">
        <div className="flex flex-col items-center gap-2">
          <span className="text-4xl">{rank.emoji}</span>
          <h2 className="text-3xl font-outfit font-black text-white/90 uppercase tracking-wider">
            Fim de Jogo!
          </h2>
          <span className={`text-lg font-outfit font-bold uppercase tracking-[0.3em] ${rank.color}`}>
            {rank.label}
          </span>
        </div>

        <div className="glass-panel rounded-3xl p-8 w-full text-center">
          <span className="text-xs font-outfit font-semibold uppercase tracking-[0.4em] text-white/40 block mb-2">
            Pontuação Final
          </span>
          <div className="text-6xl font-outfit font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-purple animate-gradient-shift">
            {score.toLocaleString('pt-BR')}
          </div>

          {isNewRecord && (
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-sm">🏆</span>
              <span className="text-sm font-outfit font-bold text-neon-yellow animate-countdown-pulse uppercase tracking-wider">
                Novo Recorde!
              </span>
              <span className="text-sm">🏆</span>
            </div>
          )}
        </div>

        <div className="glass-panel rounded-xl px-6 py-3 flex items-center gap-4">
          <div className="flex flex-col items-center">
            <span className="text-xs font-outfit text-white/40 uppercase tracking-wider">Recorde</span>
            <span className="text-xl font-outfit font-bold text-neon-yellow">
              {highScore.toLocaleString('pt-BR')}
            </span>
          </div>
        </div>

        <button
          id="restart-button"
          onPointerDown={onRestart}
          className="
            group relative px-16 py-5 rounded-2xl font-outfit font-bold text-xl
            bg-gradient-to-r from-neon-pink to-neon-purple text-white
            transition-all duration-300 active:scale-95 mt-4
            shadow-[0_0_30px_rgba(255,45,149,0.3),0_0_60px_rgba(255,45,149,0.15)]
            hover:shadow-[0_0_40px_rgba(255,45,149,0.5),0_0_80px_rgba(255,45,149,0.25)]
          "
        >
          <span className="relative z-10 uppercase tracking-widest">Jogar Novamente</span>
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-pink to-neon-purple opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
        </button>

        <p className="text-white/20 font-outfit text-xs tracking-wider mt-2">
          Toque para jogar novamente
        </p>
      </div>
    </div>
  );
}

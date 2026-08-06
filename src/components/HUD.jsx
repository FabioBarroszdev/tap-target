import { useMemo } from 'react';

export default function HUD({ score, timeLeft, combo, gameDuration }) {
  const timePercent = (timeLeft / gameDuration) * 100;
  const isUrgent = timeLeft <= 10;

  const formattedTime = useMemo(() => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, [timeLeft]);

  return (
    <div className="absolute top-0 left-0 right-0 z-50 p-4">
      <div className="glass-panel rounded-2xl p-4 mx-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex flex-col items-start">
            <span className="text-xs font-outfit font-semibold uppercase tracking-widest text-white/50">
              Pontuação
            </span>
            <span className="text-3xl font-outfit font-black text-white tabular-nums">
              {score.toLocaleString('pt-BR')}
            </span>
          </div>

          <div className="flex flex-col items-center">
            {combo > 1 && (
              <div className="flex items-center gap-1 mb-1">
                <span className="text-xs font-outfit font-bold text-neon-yellow animate-countdown-pulse">
                  COMBO x{Math.min(combo, 5)}
                </span>
                <span className="text-xs">🔥</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-end">
            <span className="text-xs font-outfit font-semibold uppercase tracking-widest text-white/50">
              Tempo
            </span>
            <span
              className={`
                text-3xl font-outfit font-black tabular-nums
                ${isUrgent ? 'text-red-400 animate-countdown-pulse' : 'text-white'}
              `}
            >
              {formattedTime}
            </span>
          </div>
        </div>

        <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className={`
              absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-linear
              ${isUrgent
                ? 'bg-gradient-to-r from-red-500 to-orange-500'
                : 'bg-gradient-to-r from-neon-cyan to-neon-green'
              }
            `}
            style={{ width: `${timePercent}%` }}
          />
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-white/20"
            style={{ width: `${timePercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

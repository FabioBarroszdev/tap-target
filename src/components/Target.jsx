import { memo } from 'react';

function Target({ target, onHit }) {
  const handlePointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onHit(target.id);
  };

  return (
    <div
      className="absolute animate-float-up"
      style={{
        left: `${target.x}%`,
        bottom: '-100px',
        '--duration': `${target.duration}s`,
        zIndex: 10,
      }}
    >
      <div
        className={`
          relative rounded-full cursor-pointer
          ${target.hit ? 'animate-target-burst' : 'animate-target-pop'}
        `}
        style={{
          width: `${target.size}px`,
          height: `${target.size}px`,
          transform: 'translate(-50%, 0)',
        }}
        onPointerDown={handlePointerDown}
      >
        <div
          className={`
            absolute inset-0 rounded-full bg-gradient-to-br ${target.bg}
            animate-pulse-glow
          `}
          style={{
            '--glow-color': target.glow,
            color: target.glow,
          }}
        />

        <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-white/30 to-transparent" />

        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer"
            style={{ width: '50%' }}
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-outfit font-bold text-white drop-shadow-lg"
            style={{ fontSize: `${target.size * 0.28}px` }}
          >
            {target.points}
          </span>
        </div>

        {target.hit && (
          <>
            <div
              className="absolute inset-0 rounded-full border-2 animate-ring-expand"
              style={{ borderColor: target.glow }}
            />
            <div
              className="absolute inset-[-4px] rounded-full border animate-ring-expand"
              style={{ borderColor: target.glow, animationDelay: '0.1s' }}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default memo(Target);

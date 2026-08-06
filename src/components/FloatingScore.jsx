export default function FloatingScore({ data }) {
  return (
    <div
      className="absolute z-50 pointer-events-none animate-score-fly"
      style={{
        left: `${data.x}%`,
        top: '40%',
        transform: 'translateX(-50%)',
      }}
    >
      <div className="flex flex-col items-center">
        <span className="text-2xl font-outfit font-black text-neon-yellow drop-shadow-[0_0_10px_#ffe600]">
          +{data.value}
        </span>
        {data.combo > 1 && (
          <span className="text-xs font-outfit font-bold text-neon-orange uppercase tracking-wider">
            x{data.combo}
          </span>
        )}
      </div>
    </div>
  );
}

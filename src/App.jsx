import { useGameEngine } from './hooks/useGameEngine';
import StartScreen from './components/StartScreen';
import EndScreen from './components/EndScreen';
import Target from './components/Target';
import HUD from './components/HUD';
import FloatingScore from './components/FloatingScore';
import GameBackground from './components/GameBackground';

export default function App() {
  const {
    gameState,
    score,
    timeLeft,
    targets,
    combo,
    floatingScores,
    highScore,
    startGame,
    hitTarget,
    gameDuration,
  } = useGameEngine();

  if (gameState === 'idle') {
    return <StartScreen onStart={startGame} highScore={highScore} />;
  }

  if (gameState === 'ended') {
    return <EndScreen score={score} highScore={highScore} onRestart={startGame} />;
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-surface-dark">
      <GameBackground />

      <HUD
        score={score}
        timeLeft={timeLeft}
        combo={combo}
        gameDuration={gameDuration}
      />

      <div className="absolute inset-0" style={{ zIndex: 5 }}>
        {targets.map((target) => (
          <Target key={target.id} target={target} onHit={hitTarget} />
        ))}
      </div>

      {floatingScores.map((fs) => (
        <FloatingScore key={fs.id} data={fs} />
      ))}
    </div>
  );
}

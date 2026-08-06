import { useState, useEffect, useCallback, useRef } from 'react';

const GAME_DURATION = 60;
const SPAWN_INTERVAL_BASE = 800;
const SPAWN_INTERVAL_MIN = 350;
const TARGET_MIN_DURATION = 3.5;
const TARGET_MAX_DURATION = 7;
const TARGET_MIN_SIZE = 56;
const TARGET_MAX_SIZE = 90;
const TARGET_COLORS = [
  { bg: 'from-cyan-400 to-blue-500', glow: '#00f0ff', points: 10 },
  { bg: 'from-pink-500 to-rose-600', glow: '#ff2d95', points: 15 },
  { bg: 'from-yellow-400 to-amber-500', glow: '#ffe600', points: 10 },
  { bg: 'from-green-400 to-emerald-500', glow: '#39ff14', points: 10 },
  { bg: 'from-orange-400 to-red-500', glow: '#ff6a00', points: 20 },
  { bg: 'from-purple-400 to-violet-600', glow: '#b026ff', points: 25 },
];

let targetIdCounter = 0;

function createTarget() {
  const colorSet = TARGET_COLORS[Math.floor(Math.random() * TARGET_COLORS.length)];
  const size = TARGET_MIN_SIZE + Math.random() * (TARGET_MAX_SIZE - TARGET_MIN_SIZE);
  const duration = TARGET_MIN_DURATION + Math.random() * (TARGET_MAX_DURATION - TARGET_MIN_DURATION);
  const x = Math.random() * (100 - 12) + 6;

  targetIdCounter += 1;

  return {
    id: targetIdCounter,
    x,
    size,
    duration,
    ...colorSet,
    createdAt: Date.now(),
    hit: false,
  };
}

export function useGameEngine() {
  const [gameState, setGameState] = useState('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [targets, setTargets] = useState([]);
  const [combo, setCombo] = useState(0);
  const [floatingScores, setFloatingScores] = useState([]);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('tapTargetHighScore');
    return saved ? parseInt(saved, 10) : 0;
  });

  const timerRef = useRef(null);
  const spawnRef = useRef(null);
  const cleanupRef = useRef(null);
  const lastHitRef = useRef(0);

  const clearAllIntervals = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (spawnRef.current) clearInterval(spawnRef.current);
    if (cleanupRef.current) clearInterval(cleanupRef.current);
    timerRef.current = null;
    spawnRef.current = null;
    cleanupRef.current = null;
  }, []);

  const endGame = useCallback(() => {
    clearAllIntervals();
    setGameState('ended');
    setTargets([]);
    setScore((currentScore) => {
      if (currentScore > highScore) {
        localStorage.setItem('tapTargetHighScore', currentScore.toString());
        setHighScore(currentScore);
      }
      return currentScore;
    });
  }, [clearAllIntervals, highScore]);

  const startGame = useCallback(() => {
    targetIdCounter = 0;
    clearAllIntervals();
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setTargets([]);
    setCombo(0);
    setFloatingScores([]);
    setGameState('playing');
  }, [clearAllIntervals]);

  const hitTarget = useCallback((targetId) => {
    const now = Date.now();
    const timeSinceLastHit = now - lastHitRef.current;
    lastHitRef.current = now;

    setTargets((prev) => {
      const target = prev.find((t) => t.id === targetId);
      if (!target || target.hit) return prev;

      const newCombo = timeSinceLastHit < 1500 ? combo + 1 : 1;
      setCombo(newCombo);

      const multiplier = Math.min(newCombo, 5);
      const earned = target.points * multiplier;
      setScore((s) => s + earned);

      setFloatingScores((fs) => [
        ...fs,
        {
          id: now + Math.random(),
          x: target.x,
          y: 50,
          value: earned,
          combo: newCombo > 1 ? newCombo : 0,
        },
      ]);

      setTimeout(() => {
        setFloatingScores((fs) => fs.filter((f) => f.id !== now + Math.random()));
      }, 800);

      return prev.map((t) =>
        t.id === targetId ? { ...t, hit: true } : t
      );
    });

    setTimeout(() => {
      setTargets((prev) => prev.filter((t) => t.id !== targetId));
    }, 300);
  }, [combo]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, endGame]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    const elapsed = GAME_DURATION - timeLeft;
    const progress = elapsed / GAME_DURATION;
    const interval = Math.max(
      SPAWN_INTERVAL_MIN,
      SPAWN_INTERVAL_BASE - progress * (SPAWN_INTERVAL_BASE - SPAWN_INTERVAL_MIN)
    );

    if (spawnRef.current) clearInterval(spawnRef.current);

    spawnRef.current = setInterval(() => {
      setTargets((prev) => [...prev, createTarget()]);
    }, interval);

    return () => {
      if (spawnRef.current) clearInterval(spawnRef.current);
    };
  }, [gameState, timeLeft]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    cleanupRef.current = setInterval(() => {
      setTargets((prev) => {
        const now = Date.now();
        return prev.filter((t) => {
          const age = (now - t.createdAt) / 1000;
          return age < t.duration + 0.5;
        });
      });

      setFloatingScores((prev) => {
        if (prev.length > 20) return prev.slice(-10);
        return prev;
      });
    }, 1000);

    return () => {
      if (cleanupRef.current) clearInterval(cleanupRef.current);
    };
  }, [gameState]);

  const getGameResult = useCallback(() => {
    return {
      score,
      highScore: Math.max(score, highScore),
      duration: GAME_DURATION,
      timestamp: new Date().toISOString(),
    };
  }, [score, highScore]);

  return {
    gameState,
    score,
    timeLeft,
    targets,
    combo,
    floatingScores,
    highScore,
    startGame,
    hitTarget,
    getGameResult,
    gameDuration: GAME_DURATION,
  };
}

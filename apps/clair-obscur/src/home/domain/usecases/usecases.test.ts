import { PixelOutOfGridError } from '@/home/domain/errors';
import type { Level } from '@/home/domain/level';
import { LEVEL_COMPLETION_DELAY_MS, type PixelData, type PixelGridData } from '@/home/domain/pixel-grid';
import { describe, expect, it } from 'vitest';
import { injectDependencies, type GameDependencies } from './index';

const firstLevelPixels: PixelData = { '0-0': { v: 1, n: 1 }, '1-0': { v: 0, n: 1 } };
const secondLevelPixels: PixelData = { '0-0': { v: 0, n: 0 } };
const levels: Level[] = [
  { index: 0, clue: 'first', pixelData: firstLevelPixels },
  { index: 1, clue: 'second', pixelData: secondLevelPixels },
];

const createGame = () => {
  let pixelGrid: PixelGridData = {};
  let currentLevelIndex = 0;
  const scheduler = { scheduledDelayMs: null as number | null };

  const dependencies: GameDependencies = {
    pixelGridRepository: {
      get: () => pixelGrid,
      replace: (newPixelGrid) => (pixelGrid = newPixelGrid),
      saveGuess: (newPixelGrid) => (pixelGrid = newPixelGrid),
    },
    levelRepository: {
      getCurrent: () => levels[currentLevelIndex],
      moveToNext: () => levels[(currentLevelIndex = (currentLevelIndex + 1) % levels.length)],
    },
    levelCompletionScheduler: {
      schedule: (delayMs) => (scheduler.scheduledDelayMs = delayMs),
      cancel: () => (scheduler.scheduledDelayMs = null),
    },
  };

  const usecases = injectDependencies(dependencies);
  usecases.resetPixelGrid();
  return { usecases, scheduler };
};

describe('playPixelGuess', () => {
  it('schedules the level completion once the pixel grid is solved', () => {
    const { usecases, scheduler } = createGame();

    usecases.playPixelGuess({ x: 0, y: 0, guess: 1 });
    expect(scheduler.scheduledDelayMs).toBeNull();

    usecases.playPixelGuess({ x: 1, y: 0, guess: 0 });
    expect(scheduler.scheduledDelayMs).toBe(LEVEL_COMPLETION_DELAY_MS);
    expect(usecases.getGameBoard().isSolved).toBe(true);
  });

  it('cancels the level completion when a player undoes a pixel of a solved grid', () => {
    const { usecases, scheduler } = createGame();
    usecases.playPixelGuess({ x: 0, y: 0, guess: 1 });
    usecases.playPixelGuess({ x: 1, y: 0, guess: 0 });

    usecases.playPixelGuess({ x: 1, y: 0, guess: -1 });

    expect(scheduler.scheduledDelayMs).toBeNull();
    expect(usecases.getGameBoard().isSolved).toBe(false);
  });

  it('rejects a guess on a pixel outside the grid', () => {
    const { usecases } = createGame();

    expect(() => usecases.playPixelGuess({ x: 9, y: 9, guess: 1 })).toThrow(PixelOutOfGridError);
  });
});

describe('completeLevel', () => {
  it('moves to the next level with a fresh pixel grid', () => {
    const { usecases, scheduler } = createGame();
    usecases.playPixelGuess({ x: 0, y: 0, guess: 1 });
    usecases.playPixelGuess({ x: 1, y: 0, guess: 0 });

    usecases.completeLevel();

    const { level, pixelGrid } = usecases.getGameBoard();
    expect(level.clue).toBe('second');
    expect(pixelGrid).toEqual({ '0-0': { v: 0, n: 0, guess: -1 } });
    expect(scheduler.scheduledDelayMs).toBeNull();
  });
});

describe('resetPixelGrid', () => {
  it('restarts the current level and cancels a pending level completion', () => {
    const { usecases, scheduler } = createGame();
    usecases.almostSolvePixelGrid();
    usecases.playPixelGuess({ x: 1, y: 0, guess: 0 });

    usecases.resetPixelGrid();

    expect(usecases.getGameBoard().pixelGrid['0-0'].guess).toBe(-1);
    expect(scheduler.scheduledDelayMs).toBeNull();
  });
});

describe('clearWrongGuesses', () => {
  it('keeps right guesses only', () => {
    const { usecases } = createGame();
    usecases.playPixelGuess({ x: 0, y: 0, guess: 1 });
    usecases.playPixelGuess({ x: 1, y: 0, guess: 1 });

    usecases.clearWrongGuesses();

    const { pixelGrid } = usecases.getGameBoard();
    expect(pixelGrid['0-0'].guess).toBe(1);
    expect(pixelGrid['1-0'].guess).toBe(-1);
  });
});

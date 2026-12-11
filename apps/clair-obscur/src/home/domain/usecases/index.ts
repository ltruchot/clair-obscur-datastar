import { almostSolvePixelGrid } from './almost-solve-pixel-grid';
import { clearWrongGuesses } from './clear-wrong-guesses';
import { completeLevel } from './complete-level';
import type { GameDependencies } from './dependencies';
import { getGameBoard } from './get-game-board';
import { playPixelGuess, type PlayPixelGuessCommand } from './play-pixel-guess';
import { resetPixelGrid } from './reset-pixel-grid';

export const injectDependencies = (dependencies: GameDependencies) => ({
  getGameBoard: () => getGameBoard(dependencies),
  playPixelGuess: (command: PlayPixelGuessCommand) => playPixelGuess({ ...command, ...dependencies }),
  resetPixelGrid: () => resetPixelGrid(dependencies),
  clearWrongGuesses: () => clearWrongGuesses(dependencies),
  almostSolvePixelGrid: () => almostSolvePixelGrid(dependencies),
  completeLevel: () => completeLevel(dependencies),
});

export type GameUsecases = ReturnType<typeof injectDependencies>;

export type { GameDependencies } from './dependencies';
export type { GameBoard } from './get-game-board';

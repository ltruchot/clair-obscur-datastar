import { PixelOutOfGridError } from '@/home/domain/errors';
import { applyGuess, hasPixel, type PixelGuess } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';
import { syncLevelCompletion } from './sync-level-completion';

export interface PlayPixelGuessCommand {
  x: number;
  y: number;
  guess: PixelGuess;
}

export const playPixelGuess = ({
  x,
  y,
  guess,
  pixelGridRepository,
  levelCompletionScheduler,
}: PlayPixelGuessCommand & Pick<GameDependencies, 'pixelGridRepository' | 'levelCompletionScheduler'>): void => {
  const pixelGrid = pixelGridRepository.get();
  if (!hasPixel(pixelGrid, x, y)) {
    throw new PixelOutOfGridError(x, y);
  }

  const guessedPixelGrid = applyGuess(pixelGrid, { x, y, guess });
  pixelGridRepository.saveGuess(guessedPixelGrid, { x, y, guess });
  syncLevelCompletion({ pixelGrid: guessedPixelGrid, levelCompletionScheduler });
};

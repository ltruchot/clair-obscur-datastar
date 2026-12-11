import { clearWrongGuesses as clearWrongGuessesOf } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';
import { syncLevelCompletion } from './sync-level-completion';

export const clearWrongGuesses = ({
  pixelGridRepository,
  levelCompletionScheduler,
}: Pick<GameDependencies, 'pixelGridRepository' | 'levelCompletionScheduler'>): void => {
  const pixelGrid = clearWrongGuessesOf(pixelGridRepository.get());
  pixelGridRepository.replace(pixelGrid);
  syncLevelCompletion({ pixelGrid, levelCompletionScheduler });
};

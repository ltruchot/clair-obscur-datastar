import { almostSolvePixelGrid as almostSolve } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';
import { syncLevelCompletion } from './sync-level-completion';

export const almostSolvePixelGrid = ({
  pixelGridRepository,
  levelCompletionScheduler,
}: Pick<GameDependencies, 'pixelGridRepository' | 'levelCompletionScheduler'>): void => {
  const pixelGrid = almostSolve(pixelGridRepository.get());
  pixelGridRepository.replace(pixelGrid);
  syncLevelCompletion({ pixelGrid, levelCompletionScheduler });
};

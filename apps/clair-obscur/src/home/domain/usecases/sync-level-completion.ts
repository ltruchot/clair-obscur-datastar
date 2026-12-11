import { isPixelGridSolved, LEVEL_COMPLETION_DELAY_MS, type PixelGridData } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';

export const syncLevelCompletion = ({
  pixelGrid,
  levelCompletionScheduler,
}: { pixelGrid: PixelGridData } & Pick<GameDependencies, 'levelCompletionScheduler'>): void => {
  if (isPixelGridSolved(pixelGrid)) {
    levelCompletionScheduler.schedule(LEVEL_COMPLETION_DELAY_MS);
  } else {
    levelCompletionScheduler.cancel();
  }
};

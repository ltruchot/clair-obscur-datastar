import { createPixelGrid } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';

export const completeLevel = ({
  pixelGridRepository,
  levelRepository,
  levelCompletionScheduler,
}: GameDependencies): void => {
  levelCompletionScheduler.cancel();
  const nextLevel = levelRepository.moveToNext();
  pixelGridRepository.replace(createPixelGrid(nextLevel.pixelData));
};

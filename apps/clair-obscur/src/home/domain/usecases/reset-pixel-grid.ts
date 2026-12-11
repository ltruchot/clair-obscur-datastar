import { createPixelGrid } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';

export const resetPixelGrid = ({
  pixelGridRepository,
  levelRepository,
  levelCompletionScheduler,
}: GameDependencies): void => {
  levelCompletionScheduler.cancel();
  pixelGridRepository.replace(createPixelGrid(levelRepository.getCurrent().pixelData));
};

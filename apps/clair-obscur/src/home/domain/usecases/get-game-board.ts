import type { Level } from '@/home/domain/level';
import { isPixelGridSolved, type PixelGridData } from '@/home/domain/pixel-grid';
import type { GameDependencies } from './dependencies';

export interface GameBoard {
  level: Level;
  pixelGrid: PixelGridData;
  isSolved: boolean;
}

export const getGameBoard = ({
  pixelGridRepository,
  levelRepository,
}: Pick<GameDependencies, 'pixelGridRepository' | 'levelRepository'>): GameBoard => {
  const pixelGrid = pixelGridRepository.get();
  return { level: levelRepository.getCurrent(), pixelGrid, isSolved: isPixelGridSolved(pixelGrid) };
};

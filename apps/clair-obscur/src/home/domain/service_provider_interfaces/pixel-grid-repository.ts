import type { PixelChange, PixelGridData } from '@/home/domain/pixel-grid';

export interface PixelGridRepository {
  get(): PixelGridData;
  replace(pixelGrid: PixelGridData): void;
  saveGuess(pixelGrid: PixelGridData, change: Omit<PixelChange, 'timestamp'>): void;
}

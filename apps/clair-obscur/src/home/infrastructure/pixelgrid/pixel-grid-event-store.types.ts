import type { PixelChange, PixelGridData, PixelGuess } from '@/home/domain/pixel-grid';

export interface PixelGridStoreState {
  pixelGrid: PixelGridData;
}

export type PixelGridStoreSubscriber = (state: PixelGridStoreState & { victory: boolean }) => void;

export type PixelLastChangeSubscriber = (lastChange: PixelChange) => void;
export interface PixelUpdate {
  x: number;
  y: number;
  guess: PixelGuess;
}

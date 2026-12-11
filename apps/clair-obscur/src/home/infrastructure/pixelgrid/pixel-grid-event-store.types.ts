import type { PixelChange, PixelGridData } from '@/home/domain/pixel-grid';

export interface PixelGridStoreState {
  pixelGrid: PixelGridData;
}

export interface PixelGridStoreEvent<K extends keyof PixelGridStoreState = keyof PixelGridStoreState> {
  key: K;
  value: PixelGridStoreState[K];
  timestamp: number;
}

export type PixelGridStoreSubscriber = (state: PixelGridStoreState) => void;

export type PixelLastChangeSubscriber = (lastChange: PixelChange) => void;

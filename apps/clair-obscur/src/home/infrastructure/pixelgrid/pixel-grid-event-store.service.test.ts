import type { PixelData } from '@/home/domain/pixel-grid';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PixelGridEventStore } from './pixel-grid-event-store.service';

const LEVEL_COMPLETION_DELAY_MS = 20_000;

const pixelData: PixelData = {
  '0-0': { v: 1, n: 2 },
  '1-0': { v: 0, n: 2 },
};

const solve = (store: PixelGridEventStore): void => {
  store.updatePixel({ x: 0, y: 0, guess: 1 });
  store.updatePixel({ x: 1, y: 0, guess: 0 });
};

describe('PixelGridEventStore level completion', () => {
  let store: PixelGridEventStore;
  let onLevelComplete: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    store = new PixelGridEventStore();
    store.initialize(pixelData);
    onLevelComplete = vi.fn();
    store.setOnLevelCompleteCallback(onLevelComplete);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('completes the level once the grid stays solved for the full delay', () => {
    solve(store);

    vi.advanceTimersByTime(LEVEL_COMPLETION_DELAY_MS);

    expect(onLevelComplete).toHaveBeenCalledTimes(1);
  });

  it('does not complete the level when a player undoes a pixel before the delay ends', () => {
    solve(store);
    vi.advanceTimersByTime(LEVEL_COMPLETION_DELAY_MS / 2);

    store.updatePixel({ x: 0, y: 0, guess: -1 });
    vi.advanceTimersByTime(LEVEL_COMPLETION_DELAY_MS);

    expect(onLevelComplete).not.toHaveBeenCalled();
  });

  it('restarts the full delay when the grid is solved again', () => {
    solve(store);
    vi.advanceTimersByTime(LEVEL_COMPLETION_DELAY_MS / 2);
    store.updatePixel({ x: 0, y: 0, guess: -1 });

    store.updatePixel({ x: 0, y: 0, guess: 1 });
    vi.advanceTimersByTime(LEVEL_COMPLETION_DELAY_MS - 1);
    expect(onLevelComplete).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onLevelComplete).toHaveBeenCalledTimes(1);
  });
});

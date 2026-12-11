import { describe, expect, it } from 'vitest';
import {
  almostSolvePixelGrid,
  applyGuess,
  clearWrongGuesses,
  createPixelGrid,
  hasPixel,
  isPixelGridSolved,
  type PixelGridData,
} from './pixel-grid';

const pixelGrid: PixelGridData = {
  '0-0': { v: 1, n: 1, guess: 1 },
  '1-0': { v: 0, n: 1, guess: 1 },
  '0-1': { v: 0, n: 1, guess: -1 },
};

describe('pixel grid', () => {
  it('creates a pixel grid where no pixel is guessed yet', () => {
    expect(createPixelGrid({ '0-0': { v: 1, n: 1 } })).toEqual({ '0-0': { v: 1, n: 1, guess: -1 } });
  });

  it('is solved only when every guess matches its pixel value', () => {
    expect(isPixelGridSolved(pixelGrid)).toBe(false);
    expect(
      isPixelGridSolved(applyGuess(applyGuess(pixelGrid, { x: 1, y: 0, guess: 0 }), { x: 0, y: 1, guess: 0 })),
    ).toBe(true);
  });

  it('tells whether a pixel belongs to the grid', () => {
    expect(hasPixel(pixelGrid, 1, 0)).toBe(true);
    expect(hasPixel(pixelGrid, 9, 9)).toBe(false);
  });

  it('applies a guess without mutating the original grid', () => {
    const guessed = applyGuess(pixelGrid, { x: 0, y: 1, guess: 0 });
    expect(guessed['0-1'].guess).toBe(0);
    expect(pixelGrid['0-1'].guess).toBe(-1);
  });

  it('clears wrong guesses and keeps right ones', () => {
    expect(clearWrongGuesses(pixelGrid)).toEqual({
      '0-0': { v: 1, n: 1, guess: 1 },
      '1-0': { v: 0, n: 1, guess: -1 },
      '0-1': { v: 0, n: 1, guess: -1 },
    });
  });

  it('almost solves the grid, leaving the first wrong pixel in reading order unguessed', () => {
    const almostSolved = almostSolvePixelGrid(pixelGrid);
    expect(almostSolved['1-0'].guess).toBe(-1);
    expect(almostSolved['0-1'].guess).toBe(0);
    expect(isPixelGridSolved(almostSolved)).toBe(false);
  });
});

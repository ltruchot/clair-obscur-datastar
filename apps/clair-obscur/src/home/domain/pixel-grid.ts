export type PixelKey = `${number}-${number}`;

export type PixelValue = 0 | 1;

export type PixelNeighborCount = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type PixelGuess = -1 | 0 | 1;

export interface PixelInfo {
  v: PixelValue;
  n: PixelNeighborCount;
}

export type PixelData = Record<PixelKey, PixelInfo>;

export type PixelGridData = Record<PixelKey, PixelInfo & { guess: PixelGuess }>;

export interface PixelChange {
  x: number;
  y: number;
  guess: PixelGuess;
  timestamp: number;
}

export interface PixelGridChange {
  pixelGrid: PixelGridData;
  timestamp: number;
}

export const LEVEL_COMPLETION_DELAY_MS = 20_000;

const toPixelKey = (x: number, y: number): PixelKey => `${x}-${y}`;

const mapPixels = <Pixel>(
  pixels: Record<PixelKey, Pixel>,
  transform: (pixel: Pixel, key: PixelKey) => PixelInfo & { guess: PixelGuess },
): PixelGridData =>
  Object.fromEntries(
    Object.entries(pixels).map(([key, pixel]) => [key, transform(pixel, key as PixelKey)]),
  ) as PixelGridData;

export const createPixelGrid = (pixelData: PixelData): PixelGridData =>
  mapPixels(pixelData, (pixel) => ({ ...pixel, guess: -1 }));

export const isPixelGridSolved = (pixelGrid: PixelGridData): boolean =>
  Object.values(pixelGrid).every((pixel) => pixel.guess === pixel.v);

export const hasPixel = (pixelGrid: PixelGridData, x: number, y: number): boolean => toPixelKey(x, y) in pixelGrid;

export const applyGuess = (pixelGrid: PixelGridData, { x, y, guess }: Omit<PixelChange, 'timestamp'>): PixelGridData =>
  mapPixels(pixelGrid, (pixel, key) => (key === toPixelKey(x, y) ? { ...pixel, guess } : pixel));

export const clearWrongGuesses = (pixelGrid: PixelGridData): PixelGridData =>
  mapPixels(pixelGrid, (pixel) => ({ ...pixel, guess: pixel.guess === pixel.v ? pixel.guess : -1 }));

const byReadingOrder = (a: PixelKey, b: PixelKey): number => {
  const [xA, yA] = a.split('-').map(Number);
  const [xB, yB] = b.split('-').map(Number);
  return yA === yB ? xA - xB : yA - yB;
};

export const almostSolvePixelGrid = (pixelGrid: PixelGridData): PixelGridData => {
  const firstWrongPixelKey = (Object.keys(pixelGrid) as PixelKey[])
    .sort(byReadingOrder)
    .find((key) => pixelGrid[key].guess !== pixelGrid[key].v);

  return mapPixels(pixelGrid, (pixel, key) => ({ ...pixel, guess: key === firstWrongPixelKey ? -1 : pixel.v }));
};

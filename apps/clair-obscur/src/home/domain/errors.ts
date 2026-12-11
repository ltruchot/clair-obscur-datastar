export class PixelOutOfGridError extends Error {
  constructor(x: number, y: number) {
    super(`Pixel ${x}-${y} is not part of the current pixel grid`);
    this.name = 'PixelOutOfGridError';
  }
}

export interface LevelCompletionScheduler {
  schedule(delayMs: number): void;
  cancel(): void;
}

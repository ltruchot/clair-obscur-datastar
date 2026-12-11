import type { LevelCompletionScheduler } from '@/home/domain/service_provider_interfaces/level-completion-scheduler';

export class TimeoutLevelCompletionScheduler implements LevelCompletionScheduler {
  private timeoutId: NodeJS.Timeout | null = null;

  constructor(private readonly onLevelCompletionDue: () => void) {}

  schedule(delayMs: number): void {
    if (this.timeoutId !== null) {
      return;
    }
    this.timeoutId = setTimeout(() => {
      this.timeoutId = null;
      this.onLevelCompletionDue();
    }, delayMs);
  }

  cancel(): void {
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
}

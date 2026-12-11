import type { LevelCompletionScheduler } from '@/home/domain/service_provider_interfaces/level-completion-scheduler';
import type { LevelRepository } from '@/home/domain/service_provider_interfaces/level-repository';
import type { PixelGridRepository } from '@/home/domain/service_provider_interfaces/pixel-grid-repository';

export interface GameDependencies {
  pixelGridRepository: PixelGridRepository;
  levelRepository: LevelRepository;
  levelCompletionScheduler: LevelCompletionScheduler;
}

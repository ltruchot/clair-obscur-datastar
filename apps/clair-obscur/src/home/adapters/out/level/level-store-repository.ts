import type { Level } from '@/home/domain/level';
import type { LevelRepository } from '@/home/domain/service_provider_interfaces/level-repository';
import { getNextLevelIndex } from '@/home/infrastructure/level/level-configuration';
import type { LevelStoreService } from '@/home/infrastructure/level/level-store.service';

export class LevelStoreRepository implements LevelRepository {
  constructor(private readonly levelStore: LevelStoreService) {}

  getCurrent(): Level {
    return this.levelStore.getCurrentLevel();
  }

  moveToNext(): Level {
    this.levelStore.setCurrentLevelIndex(getNextLevelIndex(this.levelStore.getCurrentLevelIndex()));
    return this.levelStore.getCurrentLevel();
  }
}

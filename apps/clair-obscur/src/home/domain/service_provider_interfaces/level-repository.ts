import type { Level } from '@/home/domain/level';

export interface LevelRepository {
  getCurrent(): Level;
  moveToNext(): Level;
}

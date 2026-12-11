import type { PixelChange, PixelGridData } from '@/home/domain/pixel-grid';
import type { PixelGridRepository } from '@/home/domain/service_provider_interfaces/pixel-grid-repository';
import type { PixelGridEventStore } from '@/home/infrastructure/pixelgrid/pixel-grid-event-store.service';

export class EventStorePixelGridRepository implements PixelGridRepository {
  constructor(private readonly eventStore: PixelGridEventStore) {}

  get(): PixelGridData {
    return this.eventStore.read().pixelGrid;
  }

  replace(pixelGrid: PixelGridData): void {
    this.eventStore.write(pixelGrid);
  }

  saveGuess(pixelGrid: PixelGridData, change: Omit<PixelChange, 'timestamp'>): void {
    this.eventStore.writeLastChange(pixelGrid, change);
  }
}

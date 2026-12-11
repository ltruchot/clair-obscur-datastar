import type { PixelChange, PixelGridData } from '@/home/domain/pixel-grid';
import type {
  PixelGridStoreState,
  PixelGridStoreSubscriber,
  PixelLastChangeSubscriber,
} from './pixel-grid-event-store.types';

export class PixelGridEventStore {
  private state: PixelGridStoreState = {
    pixelGrid: {},
  };

  private subscribers = new Map<string, PixelGridStoreSubscriber>();

  private lastChangeSubscribers = new Map<string, PixelLastChangeSubscriber>();

  read(): PixelGridStoreState {
    return this.state;
  }

  write(pixelGrid: PixelGridData): void {
    this.state = { pixelGrid };
    this.subscribers.forEach((subscriber) => subscriber(this.state));
  }

  writeLastChange(pixelGrid: PixelGridData, lastChange: Omit<PixelChange, 'timestamp'>): void {
    this.state = { pixelGrid };
    this.lastChangeSubscribers.forEach((subscriber) => subscriber({ ...lastChange, timestamp: new Date().getTime() }));
  }

  subscribe(sessionId: string, subscriber: PixelGridStoreSubscriber): () => void {
    this.subscribers.set(sessionId, subscriber);

    return () => {
      this.subscribers.delete(sessionId);
    };
  }

  subscribeLastChange(sessionId: string, subscriber: PixelLastChangeSubscriber): () => void {
    this.lastChangeSubscribers.set(sessionId, subscriber);

    return () => {
      this.lastChangeSubscribers.delete(sessionId);
    };
  }
}

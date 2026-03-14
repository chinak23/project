import type { GameEvents } from '../types';

type EventCallback<T = unknown> = (data: T) => void;

export class EventBus {
  private listeners = new Map<string, Set<EventCallback>>();

  on<K extends keyof GameEvents>(
    event: K,
    callback: EventCallback<GameEvents[K]>,
  ): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback as EventCallback);
  }

  off<K extends keyof GameEvents>(
    event: K,
    callback: EventCallback<GameEvents[K]>,
  ): void {
    this.listeners.get(event)?.delete(callback as EventCallback);
  }

  emit<K extends keyof GameEvents>(event: K, data: GameEvents[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const cb of set) {
      try {
        cb(data);
      } catch (err) {
        console.error(`[EventBus] Error in handler for "${event}":`, err);
      }
    }
  }

  clear(): void {
    this.listeners.clear();
  }
}

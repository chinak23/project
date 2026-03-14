import type { GameState } from '../types';
import { createInitialState } from '../constants';
import type { EventBus } from './EventBus';

const STORAGE_KEY = 'banana-rush-save';

export class StateManager {
  private state: GameState;
  private events: EventBus;

  constructor(events: EventBus) {
    this.events = events;
    this.state = this.load();
  }

  getState(): Readonly<GameState> {
    return this.state;
  }

  /**
   * Shallow-merge partial update into state and persist.
   * Nested objects (garden, inventory, settings) should be spread by caller:
   *
   *   state.updateState({
   *     garden: { ...state.getState().garden, slots: newSlots }
   *   });
   */
  updateState(partial: Partial<GameState>): void {
    Object.assign(this.state, partial);
    this.save();
    this.events.emit('state:updated', partial);
  }

  save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      console.warn('[StateManager] Could not persist state');
    }
  }

  load(): GameState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GameState;
        return this.migrate(parsed);
      }
    } catch {
      console.warn('[StateManager] Could not load state, starting fresh');
    }
    return createInitialState();
  }

  reset(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.state = createInitialState();
    this.events.emit('state:updated', this.state);
  }

  /**
   * Ensure saved data from older versions has all required fields.
   * Merges missing keys from a fresh initial state.
   */
  private migrate(saved: GameState): GameState {
    const fresh = createInitialState();
    return {
      ...fresh,
      ...saved,
      bestScore: { ...fresh.bestScore, ...saved.bestScore },
      garden: {
        slots: saved.garden?.slots ?? fresh.garden.slots,
      },
      inventory: {
        boosts: { ...fresh.inventory.boosts, ...saved.inventory?.boosts },
      },
      settings: { ...fresh.settings, ...saved.settings },
    };
  }
}

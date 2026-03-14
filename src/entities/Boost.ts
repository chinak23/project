import type { BoostType } from '../types';

/**
 * TODO [Разработчик 7]: Реализовать сущность активного буста.
 *
 * Рекомендуемый интерфейс:
 * - type: BoostType
 * - remainingMs: number | null  (null = весь забег)
 * - active: boolean
 * - update(dt: number): void
 * - activate(): void
 * - deactivate(): void
 */
export class Boost {
  type: BoostType;
  remainingMs: number | null;
  active = false;

  constructor(type: BoostType, durationMs: number | null) {
    this.type = type;
    this.remainingMs = durationMs;
  }

  update(dt: number): void {
    if (!this.active || this.remainingMs === null) return;
    this.remainingMs -= dt * 1000;
    if (this.remainingMs <= 0) {
      this.active = false;
    }
  }
}

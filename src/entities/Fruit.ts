import type { FruitType } from '../types';

/**
 * TODO [Разработчик 3]: Реализовать сущность фрукта для сада.
 *
 * Рекомендуемый интерфейс:
 * - type: FruitType
 * - plantedAt: number (timestamp)
 * - growthTime: number (мс до созревания)
 * - getProgress(): number (0..1)
 * - isReady(): boolean
 * - isSpoiled(): boolean (протух: время > growthTime × GARDEN_SPOIL_MULTIPLIER)
 */
export class Fruit {
  type: FruitType;
  plantedAt: number;
  growthTime: number;

  constructor(type: FruitType, growthTime: number) {
    this.type = type;
    this.plantedAt = Date.now();
    this.growthTime = growthTime;
  }

  getProgress(): number {
    const elapsed = Date.now() - this.plantedAt;
    return Math.min(1, elapsed / this.growthTime);
  }

  isReady(): boolean {
    return this.getProgress() >= 1;
  }
}

import type { BoostType } from '../types';
import { BOOST_CONFIGS } from '../constants';
import { Boost } from '../entities/Boost';

/**
 * TODO [Разработчик 7]: Реализовать систему бустов.
 *
 * Ответственность:
 * - Активация бустов из инвентаря перед/во время забега
 * - Управление тайменгами (timed vs whole-run vs one-shot)
 * - Предоставление API для RunScene: isActive(type), getMultiplier(), etc.
 * - Emit событий boost:activate, boost:expire
 *
 * Базовый каркас ниже.
 */
export class BoostSystem {
  private active: Boost[] = [];

  activateBoost(type: BoostType): void {
    const cfg = BOOST_CONFIGS[type];
    const boost = new Boost(type, cfg.durationMs);
    boost.active = true;
    this.active.push(boost);
  }

  update(dt: number): void {
    for (const b of this.active) b.update(dt);
    this.active = this.active.filter((b) => b.active);
  }

  isActive(type: BoostType): boolean {
    return this.active.some((b) => b.type === type && b.active);
  }

  getActive(): readonly Boost[] {
    return this.active;
  }

  clear(): void {
    this.active = [];
  }
}

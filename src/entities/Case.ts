import type { CaseType, BoostType } from '../types';
import { CASE_CONFIGS } from '../constants';

/**
 * TODO [Разработчик 4]: Реализовать логику открытия кейса.
 *
 * Базовая реализация weighted random уже предоставлена.
 * Добавьте анимацию, визуал, интеграцию с CaseShopScene.
 */
export class Case {
  type: CaseType;

  constructor(type: CaseType) {
    this.type = type;
  }

  /** Weighted random drop from case config. */
  roll(): BoostType[] {
    const config = CASE_CONFIGS[this.type];
    const count =
      config.minDrops +
      Math.floor(Math.random() * (config.maxDrops - config.minDrops + 1));

    const results: BoostType[] = [];
    const totalWeight = config.drops.reduce((s, d) => s + d.weight, 0);

    for (let i = 0; i < count; i++) {
      let roll = Math.random() * totalWeight;
      for (const drop of config.drops) {
        roll -= drop.weight;
        if (roll <= 0) {
          results.push(drop.boost);
          break;
        }
      }
    }
    return results;
  }
}

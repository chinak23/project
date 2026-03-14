import type { CaseType, BoostType, GameState } from '../types';
import { CASE_CONFIGS } from '../constants';
import { Case } from '../entities/Case';

/**
 * TODO [Разработчик 4]: Реализовать систему кейсов.
 *
 * Ответственность:
 * - Покупка кейса (проверка монет, списание)
 * - Открытие кейса (рандом дропа)
 * - Добавление бустов в инвентарь
 * - Анимация открытия (координация с CaseShopScene)
 *
 * Базовые хелперы ниже.
 */
export class CaseSystem {
  static canAfford(state: GameState, caseType: CaseType): boolean {
    return state.coins >= CASE_CONFIGS[caseType].cost;
  }

  static buy(state: GameState, caseType: CaseType): { state: GameState; boosts: BoostType[] } | null {
    if (!CaseSystem.canAfford(state, caseType)) return null;

    const c = new Case(caseType);
    const boosts = c.roll();
    const cost = CASE_CONFIGS[caseType].cost;

    const newBoosts = { ...state.inventory.boosts };
    for (const b of boosts) {
      newBoosts[b] = (newBoosts[b] || 0) + 1;
    }

    return {
      state: {
        ...state,
        coins: state.coins - cost,
        inventory: { boosts: newBoosts },
      },
      boosts,
    };
  }
}

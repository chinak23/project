import type { FruitType, GameState, GardenSlot } from '../types';
import { FRUIT_CONFIGS, GARDEN_SPOIL_MULTIPLIER } from '../constants';

/**
 * TODO [Разработчик 3]: Реализовать систему сада.
 *
 * Ответственность:
 * - Посадка фрукта в свободный слот (списание монет)
 * - Расчёт прогресса роста на основе Date.now() - plantedAt
 * - Определение готовности к сбору
 * - Определение порчи (spoiled)
 * - Сбор урожая → начисление энергии через StateManager
 * - Покупка дополнительных слотов
 *
 * Базовые хелперы ниже.
 */
export class GardenSystem {
  static getSlotProgress(slot: GardenSlot): number {
    if (!slot.fruit || !slot.plantedAt) return 0;
    const cfg = FRUIT_CONFIGS[slot.fruit];
    const elapsed = Date.now() - slot.plantedAt;
    return Math.min(1, elapsed / cfg.growthTime);
  }

  static isReady(slot: GardenSlot): boolean {
    return GardenSystem.getSlotProgress(slot) >= 1;
  }

  static isSpoiled(slot: GardenSlot): boolean {
    if (!slot.fruit || !slot.plantedAt) return false;
    const cfg = FRUIT_CONFIGS[slot.fruit];
    const maxTime = cfg.growthTime * GARDEN_SPOIL_MULTIPLIER;
    return Date.now() - slot.plantedAt > maxTime;
  }

  static plant(
    state: GameState,
    slotIndex: number,
    fruit: FruitType,
  ): GameState | null {
    const slot = state.garden.slots[slotIndex];
    if (!slot || !slot.unlocked || slot.fruit) return null;

    const cost = FRUIT_CONFIGS[fruit].cost;
    if (state.coins < cost) return null;

    const newSlots = [...state.garden.slots];
    newSlots[slotIndex] = { ...slot, fruit, plantedAt: Date.now() };

    return {
      ...state,
      coins: state.coins - cost,
      garden: { slots: newSlots },
    };
  }

  static harvest(state: GameState, slotIndex: number): GameState | null {
    const slot = state.garden.slots[slotIndex];
    if (!slot?.fruit || !GardenSystem.isReady(slot)) return null;
    if (GardenSystem.isSpoiled(slot)) {
      const newSlots = [...state.garden.slots];
      newSlots[slotIndex] = { ...slot, fruit: null, plantedAt: null };
      return { ...state, garden: { slots: newSlots } };
    }

    const energy = FRUIT_CONFIGS[slot.fruit].energyYield;
    const newSlots = [...state.garden.slots];
    newSlots[slotIndex] = { ...slot, fruit: null, plantedAt: null };

    return {
      ...state,
      energy: state.energy + energy,
      garden: { slots: newSlots },
    };
  }
}

import type { SceneContext } from '../types';
import { StubScene } from './StubScene';

/**
 * TODO [Разработчик 3]: Реализовать экран сада.
 *
 * Ответственность:
 * - Отображение грядок (GardenSlot[])
 * - Посадка фруктов (выбор из магазина семян)
 * - Реалтайм таймеры роста (Date.now() - plantedAt)
 * - Сбор урожая → начисление энергии
 * - Покупка дополнительных грядок
 * - Emit событий: garden:plant, garden:harvest
 */
export class GardenScene extends StubScene {
  constructor(ctx: SceneContext) {
    super(ctx, 'garden');
  }
}

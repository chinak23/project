import type { SceneContext } from '../types';
import { StubScene } from './StubScene';

/**
 * TODO [Разработчик 4]: Реализовать магазин кейсов.
 *
 * Ответственность:
 * - Отображение 3 типов кейсов (bronze/silver/gold) с ценами
 * - Покупка кейса → списание монет
 * - Анимация открытия (рулетка / вскрытие)
 * - Случайный дроп буста по таблице шансов (CASE_CONFIGS)
 * - Инвентарь бустов — отображение текущих запасов
 * - Emit событий: shop:buy-case, shop:open-case
 */
export class CaseShopScene extends StubScene {
  constructor(ctx: SceneContext) {
    super(ctx, 'caseShop');
  }
}

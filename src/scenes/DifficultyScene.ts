import type { SceneContext } from '../types';
import { StubScene } from './StubScene';

/**
 * TODO [Разработчик 6]: Реализовать экран выбора сложности.
 *
 * Ответственность:
 * - Три карточки сложности (easy/medium/hard) с параметрами
 * - Визуальное сравнение (lifetime, maxBananas, множитель монет)
 * - Проверка энергии (>= 1) перед стартом
 * - Выбор бустов из инвентаря (до MAX_BOOSTS_PER_RUN)
 * - Кнопка "Старт" → emit scene:change { to: 'run', data: { difficulty, boosts } }
 * - Кнопка "Назад" → menu
 */
export class DifficultyScene extends StubScene {
  constructor(ctx: SceneContext) {
    super(ctx, 'difficulty');
  }
}

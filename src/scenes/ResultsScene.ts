import type { SceneContext } from '../types';
import { StubScene } from './StubScene';

/**
 * TODO [Разработчик 5]: Реализовать экран результатов.
 *
 * Ответственность:
 * - Получение RunResult через onEnter(data)
 * - Анимированный подсчёт очков / монет
 * - Статистика: бананов кликнуто, золотых, гнилых, точность
 * - Обновление bestScore если побит рекорд
 * - Кнопки "Ещё раз" (→ difficulty) и "В меню" (→ menu)
 */
export class ResultsScene extends StubScene {
  constructor(ctx: SceneContext) {
    super(ctx, 'results');
  }
}

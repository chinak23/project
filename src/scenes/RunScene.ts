import type { SceneContext } from '../types';
import { StubScene } from './StubScene';

/**
 * TODO [Разработчик 2]: Реализовать основной забег.
 *
 * Ответственность:
 * - BananaSpawner: спавн бананов по таймеру (normal/golden/rotten)
 * - Обработка кликов по бананам (hitTest)
 * - Подсчёт очков и монет с учётом множителя сложности
 * - Таймер 60 секунд
 * - Интеграция с BoostSystem
 * - Emit событий: run:start, run:end, run:banana-clicked
 *
 * Сцена получает { difficulty } через onEnter(data).
 */
export class RunScene extends StubScene {
  constructor(ctx: SceneContext) {
    super(ctx, 'run');
  }
}

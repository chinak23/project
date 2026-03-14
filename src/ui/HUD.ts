/**
 * TODO [Разработчик 10]: Реализовать игровой HUD забега.
 *
 * Ответственность:
 * - Отображение таймера (MM:SS) в верхней части экрана
 * - Текущий счёт
 * - Множитель монет для текущей сложности
 * - Индикаторы активных бустов с оставшимся временем
 * - Анимированные числа при изменении счёта (+N всплывает)
 *
 * Рендерится поверх RunScene.
 */
export class HUD {
  private score = 0;
  private timerText = '01:00';
  private multiplierText = '×1';

  setScore(v: number): void {
    this.score = v;
  }

  setTimer(formatted: string): void {
    this.timerText = formatted;
  }

  setMultiplier(v: number): void {
    this.multiplierText = `×${v}`;
  }

  render(_rc: CanvasRenderingContext2D): void {
    // TODO: implement HUD rendering
    void this.score;
    void this.timerText;
    void this.multiplierText;
  }
}

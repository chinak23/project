/**
 * TODO [Разработчик 10]: Реализовать систему таймеров.
 *
 * Ответственность:
 * - Обратный таймер забега (60 → 0 секунд)
 * - Форматирование MM:SS
 * - Callback при завершении
 * - Пауза / возобновление (если потребуется)
 * - Интеграция с HUD для отображения
 *
 * Базовый каркас ниже.
 */
export class TimerSystem {
  private remainingMs: number;
  private running = false;
  private onComplete: (() => void) | null = null;

  constructor(durationMs: number) {
    this.remainingMs = durationMs;
  }

  start(onComplete: () => void): void {
    this.running = true;
    this.onComplete = onComplete;
  }

  stop(): void {
    this.running = false;
  }

  reset(durationMs: number): void {
    this.remainingMs = durationMs;
    this.running = false;
  }

  update(dt: number): void {
    if (!this.running) return;
    this.remainingMs -= dt * 1000;
    if (this.remainingMs <= 0) {
      this.remainingMs = 0;
      this.running = false;
      this.onComplete?.();
    }
  }

  getRemainingMs(): number {
    return Math.max(0, this.remainingMs);
  }

  getFormatted(): string {
    const totalSec = Math.ceil(this.getRemainingMs() / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  isRunning(): boolean {
    return this.running;
  }
}

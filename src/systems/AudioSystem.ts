import type { AssetLoader } from '../core/AssetLoader';

/**
 * TODO [Разработчик 8]: Реализовать аудио-систему.
 *
 * Ответственность:
 * - Фоновая музыка (loop, fade in/out)
 * - SFX: pop, bling, splat, whoosh, и т.д.
 * - Управление громкостью (master / music / sfx)
 * - Пул AudioContext-ов для одновременного воспроизведения
 * - Интеграция с settings.soundEnabled / musicEnabled
 *
 * Базовый каркас ниже.
 */
export class AudioSystem {
  private assets: AssetLoader;
  private soundEnabled = true;
  private musicEnabled = true;

  constructor(assets: AssetLoader) {
    this.assets = assets;
  }

  setSoundEnabled(v: boolean): void {
    this.soundEnabled = v;
  }

  setMusicEnabled(v: boolean): void {
    this.musicEnabled = v;
  }

  playSFX(key: string): void {
    if (!this.soundEnabled) return;
    const audio = this.assets.getAudio(key);
    if (audio) {
      const clone = audio.cloneNode() as HTMLAudioElement;
      clone.play().catch(() => {});
    }
  }

  playMusic(_key: string): void {
    if (!this.musicEnabled) return;
    // TODO: implement looped background music
  }

  stopMusic(): void {
    // TODO: stop current background music
  }
}

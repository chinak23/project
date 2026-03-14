import type { Difficulty, BananaType, Position } from '../types';
import { DIFFICULTY_CONFIGS, BANANA_CONFIGS } from '../constants';
import { Banana } from '../entities/Banana';

/**
 * TODO [Разработчик 2]: Реализовать спавнер бананов.
 *
 * Ответственность:
 * - Таймер спавна на основе DifficultyConfig.spawnInterval
 * - Случайная позиция в пределах игрового поля (safe zone)
 * - Определение типа банана: normal/golden/rotten по шансам
 * - Пул бананов (object pooling для производительности)
 * - Поддержка бустов: bananaRain (+50% частота), goldenFever (40% golden)
 *
 * Базовый каркас ниже.
 */
export class BananaSpawner {
  private difficulty: Difficulty = 'easy';
  private bananas: Banana[] = [];
  private timeSinceSpawn = 0;

  setDifficulty(d: Difficulty): void {
    this.difficulty = d;
    this.bananas = [];
    this.timeSinceSpawn = 0;
  }

  update(dt: number, fieldWidth: number, fieldHeight: number): void {
    const config = DIFFICULTY_CONFIGS[this.difficulty];

    this.timeSinceSpawn += dt * 1000;
    if (
      this.timeSinceSpawn >= config.spawnInterval &&
      this.bananas.length < config.maxBananas
    ) {
      this.timeSinceSpawn = 0;
      this.spawn(config.hitboxSize, fieldWidth, fieldHeight);
    }

    for (const b of this.bananas) b.update(dt);
    this.bananas = this.bananas.filter((b) => b.alive);
  }

  getBananas(): readonly Banana[] {
    return this.bananas;
  }

  private spawn(hitbox: number, fw: number, fh: number): void {
    const type = this.rollType();
    const cfg = BANANA_CONFIGS[type];
    const dcfg = DIFFICULTY_CONFIGS[this.difficulty];
    const size = hitbox * cfg.sizeMultiplier;
    const pos: Position = {
      x: size / 2 + Math.random() * (fw - size),
      y: size / 2 + Math.random() * (fh - size),
    };
    this.bananas.push(
      new Banana(type, pos, dcfg.lifetime * cfg.lifetimeMultiplier, size),
    );
  }

  private rollType(): BananaType {
    const cfg = DIFFICULTY_CONFIGS[this.difficulty];
    const r = Math.random();
    if (r < cfg.rottenChance) return 'rotten';
    if (r < cfg.rottenChance + cfg.goldenChance) return 'golden';
    return 'normal';
  }
}

import type { Position } from '../types';

/**
 * TODO [Разработчик 9]: Реализовать систему частиц.
 *
 * Ответственность:
 * - Генерация частиц при клике (pop, sparkle, splat)
 * - Конфетти на экране результатов
 * - Floating text (+1, +5, −3) с анимацией вверх и fade-out
 * - Object pooling для производительности
 * - update(dt) + render(rc) — вызываются из сцены
 *
 * Базовый каркас ниже.
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export class ParticleSystem {
  private particles: Particle[] = [];

  emit(origin: Position, count: number, color: string): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 150;
      this.particles.push({
        x: origin.x,
        y: origin.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.6 + Math.random() * 0.4,
        maxLife: 1,
        color,
        size: 3 + Math.random() * 4,
      });
    }
  }

  update(dt: number): void {
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 200 * dt; // gravity
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
  }

  render(rc: CanvasRenderingContext2D): void {
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      rc.globalAlpha = alpha;
      rc.fillStyle = p.color;
      rc.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    rc.globalAlpha = 1;
  }

  clear(): void {
    this.particles = [];
  }
}

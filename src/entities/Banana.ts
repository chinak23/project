import type { Position, BananaType } from '../types';

/**
 * TODO [Разработчик 2]: Реализовать игровую сущность банана.
 *
 * Рекомендуемый интерфейс:
 * - position: Position
 * - type: BananaType
 * - lifetime: number (оставшееся время жизни, мс)
 * - size: number (hitbox)
 * - alive: boolean
 * - update(dt: number): void  — уменьшает lifetime
 * - render(rc: CanvasRenderingContext2D): void
 * - hitTest(pos: Position): boolean
 */
export class Banana {
  position: Position;
  type: BananaType;
  lifetime: number;
  size: number;
  alive = true;

  constructor(type: BananaType, position: Position, lifetime: number, size: number) {
    this.type = type;
    this.position = position;
    this.lifetime = lifetime;
    this.size = size;
  }

  update(dt: number): void {
    this.lifetime -= dt * 1000;
    if (this.lifetime <= 0) {
      this.alive = false;
    }
  }

  hitTest(pos: Position): boolean {
    const halfSize = this.size / 2;
    return (
      pos.x >= this.position.x - halfSize &&
      pos.x <= this.position.x + halfSize &&
      pos.y >= this.position.y - halfSize &&
      pos.y <= this.position.y + halfSize
    );
  }

  render(_rc: CanvasRenderingContext2D): void {
    // TODO: sprite rendering
  }
}

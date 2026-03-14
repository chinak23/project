import type { SceneContext } from '../types';

export abstract class Scene {
  protected ctx: SceneContext;

  constructor(context: SceneContext) {
    this.ctx = context;
  }

  /** Called once when the scene is first registered. */
  init(): void {}

  /** Called each time the scene becomes active. */
  onEnter(_data?: unknown): void {}

  /** Called each time the scene is deactivated. */
  onExit(): void {}

  /** Per-frame logic. `dt` is delta time in seconds. */
  abstract update(dt: number): void;

  /** Per-frame rendering. */
  abstract render(rc: CanvasRenderingContext2D): void;

  /** Called when the scene is permanently removed. */
  destroy(): void {}
}

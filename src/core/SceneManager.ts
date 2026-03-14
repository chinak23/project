import type { SceneName, SceneContext } from '../types';
import { Scene } from './Scene';

type SceneFactory = (ctx: SceneContext) => Scene;

export class SceneManager {
  private scenes = new Map<SceneName, Scene>();
  private factories = new Map<SceneName, SceneFactory>();
  private current: Scene | null = null;
  private currentName: SceneName | null = null;
  private context: SceneContext;

  constructor(context: SceneContext) {
    this.context = context;
  }

  /**
   * Register a scene factory. The scene instance is created lazily
   * on first `switchTo` call, so modules can register without side effects.
   */
  register(name: SceneName, factory: SceneFactory): void {
    this.factories.set(name, factory);
  }

  switchTo(name: SceneName, data?: unknown): void {
    if (this.current) {
      this.current.onExit();
    }

    let scene = this.scenes.get(name);
    if (!scene) {
      const factory = this.factories.get(name);
      if (!factory) {
        throw new Error(`[SceneManager] No scene registered for "${name}"`);
      }
      scene = factory(this.context);
      scene.init();
      this.scenes.set(name, scene);
    }

    this.current = scene;
    this.currentName = name;
    scene.onEnter(data);
  }

  update(dt: number): void {
    this.current?.update(dt);
  }

  render(rc: CanvasRenderingContext2D): void {
    this.current?.render(rc);
  }

  getCurrentName(): SceneName | null {
    return this.currentName;
  }

  destroy(): void {
    for (const scene of this.scenes.values()) {
      scene.destroy();
    }
    this.scenes.clear();
    this.factories.clear();
    this.current = null;
    this.currentName = null;
  }
}

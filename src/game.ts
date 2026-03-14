import type { SceneContext } from './types';
import { EventBus } from './core/EventBus';
import { StateManager } from './core/StateManager';
import { InputHandler } from './core/InputHandler';
import { Renderer } from './core/Renderer';
import { AssetLoader } from './core/AssetLoader';
import { SceneManager } from './core/SceneManager';

export class Game {
  readonly context: SceneContext;
  readonly scenes: SceneManager;

  private running = false;
  private lastTime = 0;

  constructor(canvas: HTMLCanvasElement) {
    const events = new EventBus();
    const state = new StateManager(events);
    const input = new InputHandler(canvas);
    const renderer = new Renderer(canvas);
    const assets = new AssetLoader();

    this.context = { renderer, input, state, events, assets, canvas };
    this.scenes = new SceneManager(this.context);

    events.on('scene:change', ({ to, data }) => {
      this.scenes.switchTo(to, data);
    });
  }

  async start(initialScene: Parameters<SceneManager['switchTo']>[0]): Promise<void> {
    await this.context.assets.waitForAll();
    this.scenes.switchTo(initialScene);
    this.running = true;
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  stop(): void {
    this.running = false;
  }

  private loop(now: number): void {
    if (!this.running) return;

    const dt = Math.min((now - this.lastTime) / 1000, 0.1); // cap at 100ms
    this.lastTime = now;

    this.context.renderer.clear();
    this.scenes.update(dt);
    this.scenes.render(this.context.renderer.getContext());

    requestAnimationFrame((t) => this.loop(t));
  }
}

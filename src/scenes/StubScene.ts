import { Scene } from '../core/Scene';
import type { SceneContext, SceneName } from '../types';
import { Button } from '../ui/Button';
import { COLORS, FONTS } from '../constants';

/**
 * Generic placeholder scene used for screens not yet implemented.
 * Shows the scene name and a "Back to Menu" button.
 */
export class StubScene extends Scene {
  private label: string;
  private backBtn: Button;

  constructor(ctx: SceneContext, name: SceneName) {
    super(ctx);
    this.label = name.toUpperCase();

    const dpr = window.devicePixelRatio || 1;
    const w = ctx.canvas.width / dpr;

    this.backBtn = new Button({
      id: `stub-back-${name}`,
      label: '← Назад в меню',
      rect: { x: (w - 220) / 2, y: 300, width: 220, height: 48 },
      onClick: () => ctx.events.emit('scene:change', { to: 'menu' }),
    });
  }

  onEnter(): void {
    this.backBtn.mount(this.ctx);
  }

  onExit(): void {
    this.backBtn.unmount(this.ctx);
  }

  update(_dt: number): void {}

  render(rc: CanvasRenderingContext2D): void {
    const dpr = window.devicePixelRatio || 1;
    const w = this.ctx.canvas.width / dpr;

    rc.fillStyle = COLORS.textSecondary;
    rc.font = FONTS.heading;
    rc.textAlign = 'center';
    rc.textBaseline = 'middle';
    rc.fillText(this.label, w / 2, 150);

    rc.fillStyle = COLORS.textSecondary;
    rc.font = FONTS.small;
    rc.fillText('(сцена в разработке)', w / 2, 200);

    this.backBtn.render(rc);
  }
}

import { Scene } from '../core/Scene';
import type { SceneContext } from '../types';
import { Button } from '../ui/Button';
import { COLORS, FONTS } from '../constants';

export class MenuScene extends Scene {
  private buttons: Button[] = [];
  private titleBounce = 0;

  constructor(ctx: SceneContext) {
    super(ctx);
  }

  init(): void {
    const { width } = this.getLogicalSize();
    const btnW = 260;
    const btnH = 52;
    const cx = (width - btnW) / 2;
    const startY = 280;
    const gap = 70;

    this.buttons = [
      new Button({
        id: 'menu-play',
        label: 'Играть',
        rect: { x: cx, y: startY, width: btnW, height: btnH },
        onClick: () => this.ctx.events.emit('scene:change', { to: 'difficulty' }),
      }),
      new Button({
        id: 'menu-garden',
        label: 'Сад',
        rect: { x: cx, y: startY + gap, width: btnW, height: btnH },
        onClick: () => this.ctx.events.emit('scene:change', { to: 'garden' }),
      }),
      new Button({
        id: 'menu-cases',
        label: 'Кейсы',
        rect: { x: cx, y: startY + gap * 2, width: btnW, height: btnH },
        onClick: () => this.ctx.events.emit('scene:change', { to: 'caseShop' }),
      }),
    ];
  }

  onEnter(): void {
    for (const btn of this.buttons) btn.mount(this.ctx);
  }

  onExit(): void {
    for (const btn of this.buttons) btn.unmount(this.ctx);
  }

  update(dt: number): void {
    this.titleBounce += dt * 2;
  }

  render(rc: CanvasRenderingContext2D): void {
    const { width } = this.getLogicalSize();
    const state = this.ctx.state.getState();

    const offsetY = Math.sin(this.titleBounce) * 6;
    rc.fillStyle = COLORS.primary;
    rc.font = FONTS.title;
    rc.textAlign = 'center';
    rc.textBaseline = 'middle';
    rc.fillText('BANANA RUSH', width / 2, 120 + offsetY);

    rc.fillStyle = COLORS.textSecondary;
    rc.font = FONTS.body;
    rc.fillText('Кликай. Выращивай. Побеждай.', width / 2, 180);

    for (const btn of this.buttons) btn.render(rc);

    rc.fillStyle = COLORS.textSecondary;
    rc.font = FONTS.small;
    rc.textAlign = 'center';
    rc.textBaseline = 'bottom';

    const { height } = this.getLogicalSize();
    rc.fillText(
      `Монеты: ${state.coins}   Энергия: ${state.energy}`,
      width / 2,
      height - 20,
    );
  }

  private getLogicalSize() {
    const dpr = window.devicePixelRatio || 1;
    return {
      width: this.ctx.canvas.width / dpr,
      height: this.ctx.canvas.height / dpr,
    };
  }
}

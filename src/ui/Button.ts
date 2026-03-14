import type { Rect, SceneContext } from '../types';
import { COLORS, FONTS } from '../constants';

export type ButtonState = 'normal' | 'hover' | 'pressed' | 'disabled';

export interface ButtonOptions {
  id: string;
  label: string;
  rect: Rect;
  onClick: () => void;
  disabled?: boolean;
  fontSize?: string;
}

const STATE_COLORS: Record<ButtonState, string> = {
  normal: COLORS.buttonNormal,
  hover: COLORS.buttonHover,
  pressed: COLORS.buttonPressed,
  disabled: COLORS.buttonDisabled,
};

/**
 * Canvas-drawn button with click-zone integration.
 * Call `mount()` to register click zone, `unmount()` to remove it.
 */
export class Button {
  readonly id: string;
  label: string;
  rect: Rect;
  disabled: boolean;
  private state: ButtonState = 'normal';
  private onClick: () => void;
  private font: string;
  private mounted = false;

  constructor(opts: ButtonOptions) {
    this.id = opts.id;
    this.label = opts.label;
    this.rect = { ...opts.rect };
    this.onClick = opts.onClick;
    this.disabled = opts.disabled ?? false;
    this.font = opts.fontSize
      ? `bold ${opts.fontSize} sans-serif`
      : FONTS.body;
  }

  mount(ctx: SceneContext): void {
    if (this.mounted) return;
    this.mounted = true;
    ctx.input.addZone(this.id, this.rect, () => {
      if (!this.disabled) {
        this.onClick();
      }
    });
  }

  unmount(ctx: SceneContext): void {
    if (!this.mounted) return;
    this.mounted = false;
    ctx.input.removeZone(this.id);
  }

  setDisabled(v: boolean): void {
    this.disabled = v;
    this.state = v ? 'disabled' : 'normal';
  }

  render(rc: CanvasRenderingContext2D): void {
    const s = this.disabled ? 'disabled' : this.state;
    const { x, y, width, height } = this.rect;

    rc.fillStyle = STATE_COLORS[s];
    rc.beginPath();
    const r = 8;
    rc.moveTo(x + r, y);
    rc.lineTo(x + width - r, y);
    rc.quadraticCurveTo(x + width, y, x + width, y + r);
    rc.lineTo(x + width, y + height - r);
    rc.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    rc.lineTo(x + r, y + height);
    rc.quadraticCurveTo(x, y + height, x, y + height - r);
    rc.lineTo(x, y + r);
    rc.quadraticCurveTo(x, y, x + r, y);
    rc.closePath();
    rc.fill();

    rc.fillStyle = this.disabled ? COLORS.textSecondary : COLORS.textPrimary;
    rc.font = this.font;
    rc.textAlign = 'center';
    rc.textBaseline = 'middle';
    rc.fillText(this.label, x + width / 2, y + height / 2);
  }
}

import type { Rect } from '../types';
import { COLORS, FONTS } from '../constants';

export interface PanelOptions {
  rect: Rect;
  title?: string;
  bgColor?: string;
  borderColor?: string;
  radius?: number;
}

export class Panel {
  rect: Rect;
  title: string | null;
  private bgColor: string;
  private borderColor: string;
  private radius: number;

  constructor(opts: PanelOptions) {
    this.rect = { ...opts.rect };
    this.title = opts.title ?? null;
    this.bgColor = opts.bgColor ?? COLORS.panel;
    this.borderColor = opts.borderColor ?? COLORS.panelBorder;
    this.radius = opts.radius ?? 12;
  }

  render(rc: CanvasRenderingContext2D): void {
    const { x, y, width, height } = this.rect;
    const r = this.radius;

    rc.fillStyle = this.bgColor;
    rc.beginPath();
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

    rc.strokeStyle = this.borderColor;
    rc.lineWidth = 2;
    rc.stroke();

    if (this.title) {
      rc.fillStyle = COLORS.primary;
      rc.font = FONTS.heading;
      rc.textAlign = 'center';
      rc.textBaseline = 'top';
      rc.fillText(this.title, x + width / 2, y + 16);
    }
  }
}

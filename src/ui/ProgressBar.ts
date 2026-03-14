import type { Rect } from '../types';
import { COLORS } from '../constants';

export interface ProgressBarOptions {
  rect: Rect;
  fgColor?: string;
  bgColor?: string;
  borderColor?: string;
  radius?: number;
}

export class ProgressBar {
  rect: Rect;
  /** 0..1 */
  value = 1;
  private fgColor: string;
  private bgColor: string;
  private borderColor: string;
  private radius: number;

  constructor(opts: ProgressBarOptions) {
    this.rect = { ...opts.rect };
    this.fgColor = opts.fgColor ?? COLORS.secondary;
    this.bgColor = opts.bgColor ?? COLORS.dark;
    this.borderColor = opts.borderColor ?? COLORS.panelBorder;
    this.radius = opts.radius ?? 6;
  }

  render(rc: CanvasRenderingContext2D): void {
    const { x, y, width, height } = this.rect;
    const r = this.radius;

    // background
    rc.fillStyle = this.bgColor;
    this.drawRound(rc, x, y, width, height, r);
    rc.fill();

    // fill
    const fillW = Math.max(0, width * Math.min(1, Math.max(0, this.value)));
    if (fillW > 0) {
      rc.fillStyle = this.fgColor;
      this.drawRound(rc, x, y, fillW, height, Math.min(r, fillW / 2));
      rc.fill();
    }

    // border
    rc.strokeStyle = this.borderColor;
    rc.lineWidth = 1;
    this.drawRound(rc, x, y, width, height, r);
    rc.stroke();
  }

  private drawRound(
    rc: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): void {
    rc.beginPath();
    rc.moveTo(x + r, y);
    rc.lineTo(x + w - r, y);
    rc.quadraticCurveTo(x + w, y, x + w, y + r);
    rc.lineTo(x + w, y + h - r);
    rc.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    rc.lineTo(x + r, y + h);
    rc.quadraticCurveTo(x, y + h, x, y + h - r);
    rc.lineTo(x, y + r);
    rc.quadraticCurveTo(x, y, x + r, y);
    rc.closePath();
  }
}

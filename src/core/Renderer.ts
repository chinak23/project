import type { Position, Size, TextStyle, Rect } from '../types';
import { COLORS } from '../constants';

export class Renderer {
  private rc: CanvasRenderingContext2D;
  readonly canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Cannot get 2D context');
    this.rc = ctx;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  getContext(): CanvasRenderingContext2D {
    return this.rc;
  }

  getSize(): Size {
    return { width: this.canvas.width, height: this.canvas.height };
  }

  clear(): void {
    const { width, height } = this.canvas;
    this.rc.clearRect(0, 0, width, height);
    this.rc.fillStyle = COLORS.background;
    this.rc.fillRect(0, 0, width, height);
  }

  drawImage(
    img: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number,
  ): void {
    this.rc.drawImage(img, x, y, w, h);
  }

  drawRect(rect: Rect, color: string, radius = 0): void {
    this.rc.fillStyle = color;
    if (radius > 0) {
      this.roundRect(rect.x, rect.y, rect.width, rect.height, radius);
      this.rc.fill();
    } else {
      this.rc.fillRect(rect.x, rect.y, rect.width, rect.height);
    }
  }

  drawRectStroke(rect: Rect, color: string, lineWidth = 2, radius = 0): void {
    this.rc.strokeStyle = color;
    this.rc.lineWidth = lineWidth;
    if (radius > 0) {
      this.roundRect(rect.x, rect.y, rect.width, rect.height, radius);
      this.rc.stroke();
    } else {
      this.rc.strokeRect(rect.x, rect.y, rect.width, rect.height);
    }
  }

  drawText(text: string, x: number, y: number, style: TextStyle = {}): void {
    this.rc.font = style.font ?? '20px sans-serif';
    this.rc.fillStyle = style.color ?? COLORS.textPrimary;
    this.rc.textAlign = style.align ?? 'left';
    this.rc.textBaseline = style.baseline ?? 'top';
    if (style.maxWidth) {
      this.rc.fillText(text, x, y, style.maxWidth);
    } else {
      this.rc.fillText(text, x, y);
    }
  }

  measureText(text: string, font?: string): TextMetrics {
    this.rc.font = font ?? '20px sans-serif';
    return this.rc.measureText(text);
  }

  drawCircle(center: Position, radius: number, color: string): void {
    this.rc.fillStyle = color;
    this.rc.beginPath();
    this.rc.arc(center.x, center.y, radius, 0, Math.PI * 2);
    this.rc.fill();
  }

  /** Fill the canvas with a semi-transparent overlay (for modals). */
  drawOverlay(alpha = 0.6): void {
    const { width, height } = this.canvas;
    this.rc.fillStyle = `rgba(0, 0, 0, ${alpha})`;
    this.rc.fillRect(0, 0, width, height);
  }

  // -- internal ------------------------------------------------------------

  private resize(): void {
    const dpr = window.devicePixelRatio || 1;
    const maxW = 1200;
    const w = Math.min(window.innerWidth, maxW);
    const h = window.innerHeight;

    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;

    this.rc.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private roundRect(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): void {
    this.rc.beginPath();
    this.rc.moveTo(x + r, y);
    this.rc.lineTo(x + w - r, y);
    this.rc.quadraticCurveTo(x + w, y, x + w, y + r);
    this.rc.lineTo(x + w, y + h - r);
    this.rc.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    this.rc.lineTo(x + r, y + h);
    this.rc.quadraticCurveTo(x, y + h, x, y + h - r);
    this.rc.lineTo(x, y + r);
    this.rc.quadraticCurveTo(x, y, x + r, y);
    this.rc.closePath();
  }
}

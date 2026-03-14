import type { Rect, SceneContext } from '../types';
import { COLORS, FONTS } from '../constants';
import { Button } from './Button';

export interface ModalOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

/**
 * A centered modal overlay drawn on top of any scene.
 * Handles its own click zones for confirm/cancel buttons.
 */
export class Modal {
  private visible = false;
  private title: string;
  private message: string;
  private confirmBtn: Button;
  private cancelBtn: Button | null = null;
  private panelRect: Rect;

  constructor(
    private sceneCtx: SceneContext,
    opts: ModalOptions,
  ) {
    this.title = opts.title;
    this.message = opts.message;

    const canvasW = sceneCtx.canvas.width / (window.devicePixelRatio || 1);
    const canvasH = sceneCtx.canvas.height / (window.devicePixelRatio || 1);

    const pw = Math.min(400, canvasW - 40);
    const ph = 220;
    const px = (canvasW - pw) / 2;
    const py = (canvasH - ph) / 2;
    this.panelRect = { x: px, y: py, width: pw, height: ph };

    const btnW = opts.onCancel ? (pw - 60) / 2 : pw - 40;
    const btnY = py + ph - 60;

    this.confirmBtn = new Button({
      id: 'modal-confirm',
      label: opts.confirmLabel ?? 'OK',
      rect: {
        x: opts.onCancel ? px + 20 : px + 20,
        y: btnY,
        width: btnW,
        height: 44,
      },
      onClick: () => {
        this.hide();
        opts.onConfirm();
      },
    });

    if (opts.onCancel) {
      this.cancelBtn = new Button({
        id: 'modal-cancel',
        label: opts.cancelLabel ?? 'Отмена',
        rect: { x: px + 40 + btnW, y: btnY, width: btnW, height: 44 },
        onClick: () => {
          this.hide();
          opts.onCancel!();
        },
      });
    }
  }

  show(): void {
    if (this.visible) return;
    this.visible = true;
    this.confirmBtn.mount(this.sceneCtx);
    this.cancelBtn?.mount(this.sceneCtx);
  }

  hide(): void {
    if (!this.visible) return;
    this.visible = false;
    this.confirmBtn.unmount(this.sceneCtx);
    this.cancelBtn?.unmount(this.sceneCtx);
  }

  isVisible(): boolean {
    return this.visible;
  }

  render(rc: CanvasRenderingContext2D): void {
    if (!this.visible) return;

    const canvasW = this.sceneCtx.canvas.width / (window.devicePixelRatio || 1);
    const canvasH = this.sceneCtx.canvas.height / (window.devicePixelRatio || 1);
    rc.fillStyle = 'rgba(0,0,0,0.6)';
    rc.fillRect(0, 0, canvasW, canvasH);

    const { x, y, width, height } = this.panelRect;
    rc.fillStyle = COLORS.dark;
    rc.beginPath();
    const r = 12;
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

    rc.strokeStyle = COLORS.panelBorder;
    rc.lineWidth = 2;
    rc.stroke();

    rc.fillStyle = COLORS.primary;
    rc.font = FONTS.heading;
    rc.textAlign = 'center';
    rc.textBaseline = 'top';
    rc.fillText(this.title, x + width / 2, y + 20);

    rc.fillStyle = COLORS.textPrimary;
    rc.font = FONTS.body;
    rc.fillText(this.message, x + width / 2, y + 70);

    this.confirmBtn.render(rc);
    this.cancelBtn?.render(rc);
  }
}

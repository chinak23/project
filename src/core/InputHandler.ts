import type { Position, Rect } from '../types';

export type InputEventType = 'down' | 'up' | 'move';

export interface InputEvent {
  type: InputEventType;
  pos: Position;
  timestamp: number;
}

type InputCallback = (e: InputEvent) => void;

interface ClickZone {
  id: string;
  rect: Rect;
  callback: () => void;
}

/**
 * Unified mouse + touch input normalised to canvas coordinates.
 * Delegates to click-zones first, then falls through to raw subscribers.
 */
export class InputHandler {
  private canvas: HTMLCanvasElement;
  private subscribers = new Set<InputCallback>();
  private zones: ClickZone[] = [];

  private boundPointerDown: (e: PointerEvent) => void;
  private boundPointerUp: (e: PointerEvent) => void;
  private boundPointerMove: (e: PointerEvent) => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    this.boundPointerDown = (e) => this.handle(e, 'down');
    this.boundPointerUp = (e) => this.handle(e, 'up');
    this.boundPointerMove = (e) => this.handle(e, 'move');

    canvas.addEventListener('pointerdown', this.boundPointerDown);
    canvas.addEventListener('pointerup', this.boundPointerUp);
    canvas.addEventListener('pointermove', this.boundPointerMove);
  }

  /** Subscribe to raw input events. */
  subscribe(cb: InputCallback): void {
    this.subscribers.add(cb);
  }

  unsubscribe(cb: InputCallback): void {
    this.subscribers.delete(cb);
  }

  /**
   * Register a rectangular click zone.
   * Zones are checked top-to-bottom (last registered = highest priority).
   */
  addZone(id: string, rect: Rect, callback: () => void): void {
    this.zones.push({ id, rect, callback });
  }

  removeZone(id: string): void {
    this.zones = this.zones.filter((z) => z.id !== id);
  }

  clearZones(): void {
    this.zones = [];
  }

  destroy(): void {
    this.canvas.removeEventListener('pointerdown', this.boundPointerDown);
    this.canvas.removeEventListener('pointerup', this.boundPointerUp);
    this.canvas.removeEventListener('pointermove', this.boundPointerMove);
    this.subscribers.clear();
    this.zones = [];
  }

  // -- internal ------------------------------------------------------------

  private handle(e: PointerEvent, type: InputEventType): void {
    e.preventDefault();
    const pos = this.canvasPos(e);
    const evt: InputEvent = { type, pos, timestamp: performance.now() };

    if (type === 'down') {
      for (let i = this.zones.length - 1; i >= 0; i--) {
        const z = this.zones[i];
        if (this.hitTest(pos, z.rect)) {
          z.callback();
          return;
        }
      }
    }

    for (const cb of this.subscribers) {
      cb(evt);
    }
  }

  private canvasPos(e: PointerEvent): Position {
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  private hitTest(pos: Position, rect: Rect): boolean {
    return (
      pos.x >= rect.x &&
      pos.x <= rect.x + rect.width &&
      pos.y >= rect.y &&
      pos.y <= rect.y + rect.height
    );
  }
}

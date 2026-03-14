type ProgressCallback = (loaded: number, total: number) => void;

export class AssetLoader {
  private images = new Map<string, HTMLImageElement>();
  private audio = new Map<string, HTMLAudioElement>();
  private pending: Promise<void>[] = [];
  private onProgress: ProgressCallback | null = null;
  private loaded = 0;
  private total = 0;

  setProgressCallback(cb: ProgressCallback): void {
    this.onProgress = cb;
  }

  /** Queue an image for loading. */
  loadImage(key: string, url: string): this {
    this.total++;
    const p = new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.images.set(key, img);
        this.tick();
        resolve();
      };
      img.onerror = () => {
        console.warn(`[AssetLoader] Failed to load image: ${url}`);
        this.tick();
        reject(new Error(`Failed to load ${url}`));
      };
      img.src = url;
    });
    this.pending.push(p);
    return this;
  }

  /** Queue an audio file for loading. */
  loadAudio(key: string, url: string): this {
    this.total++;
    const p = new Promise<void>((resolve) => {
      const el = new Audio();
      el.preload = 'auto';
      el.oncanplaythrough = () => {
        this.audio.set(key, el);
        this.tick();
        resolve();
      };
      el.onerror = () => {
        console.warn(`[AssetLoader] Failed to load audio: ${url}`);
        this.tick();
        resolve(); // non-critical — don't reject
      };
      el.src = url;
    });
    this.pending.push(p);
    return this;
  }

  /** Wait until all queued assets are loaded. */
  async waitForAll(): Promise<void> {
    await Promise.allSettled(this.pending);
    this.pending = [];
  }

  getImage(key: string): HTMLImageElement | undefined {
    return this.images.get(key);
  }

  getAudio(key: string): HTMLAudioElement | undefined {
    return this.audio.get(key);
  }

  hasImage(key: string): boolean {
    return this.images.has(key);
  }

  private tick(): void {
    this.loaded++;
    this.onProgress?.(this.loaded, this.total);
  }
}

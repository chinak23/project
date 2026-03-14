// ---------------------------------------------------------------------------
// Banana Rush — shared types & interfaces
// ---------------------------------------------------------------------------

import type { Renderer } from './core/Renderer';
import type { InputHandler } from './core/InputHandler';
import type { StateManager } from './core/StateManager';
import type { EventBus } from './core/EventBus';
import type { AssetLoader } from './core/AssetLoader';

// --- Primitives -----------------------------------------------------------

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Rect extends Position, Size {}

export interface TextStyle {
  font?: string;
  color?: string;
  align?: CanvasTextAlign;
  baseline?: CanvasTextBaseline;
  maxWidth?: number;
}

// --- Enums / Unions -------------------------------------------------------

export type Difficulty = 'easy' | 'medium' | 'hard';

export type BananaType = 'normal' | 'golden' | 'rotten';

export type FruitType = 'apple' | 'orange' | 'grape' | 'mango' | 'dragonfruit';

export type BoostType =
  | 'slowdown'
  | 'magnet'
  | 'doublePoints'
  | 'freeze'
  | 'bananaRain'
  | 'goldenFever'
  | 'shield';

export type CaseType = 'bronze' | 'silver' | 'gold';

export type BoostRarity = 'common' | 'rare' | 'epic';

export type SceneName =
  | 'menu'
  | 'difficulty'
  | 'run'
  | 'results'
  | 'garden'
  | 'caseShop';

// --- Config types ---------------------------------------------------------

export interface DifficultyConfig {
  lifetime: number;        // ms — how long a banana stays on screen
  maxBananas: number;      // max simultaneous bananas
  spawnInterval: number;   // ms between spawns
  hitboxSize: number;      // px — banana hitbox side
  coinMultiplier: number;  // score→coins factor
  rottenChance: number;    // 0..1
  goldenChance: number;    // 0..1
}

export interface FruitConfig {
  cost: number;
  growthTime: number;      // ms
  energyYield: number;
}

export interface CaseConfig {
  cost: number;
  drops: { boost: BoostType; weight: number }[];
  minDrops: number;
  maxDrops: number;
}

export interface BoostConfig {
  rarity: BoostRarity;
  description: string;
  durationMs: number | null; // null = whole run or one-time
}

export interface BananaConfig {
  points: number;
  lifetimeMultiplier: number; // multiplied against difficulty lifetime
  sizeMultiplier: number;     // multiplied against difficulty hitboxSize
}

// --- Game State -----------------------------------------------------------

export interface GardenSlot {
  unlocked: boolean;
  fruit: FruitType | null;
  plantedAt: number | null; // Date.now() timestamp
}

export interface GameState {
  coins: number;
  energy: number;
  totalRuns: number;
  bestScore: Record<Difficulty, number>;

  garden: {
    slots: GardenSlot[];
  };

  inventory: {
    boosts: Record<BoostType, number>;
  };

  settings: {
    soundEnabled: boolean;
    musicEnabled: boolean;
  };
}

// --- Run result (passed via events) ---------------------------------------

export interface RunResult {
  difficulty: Difficulty;
  score: number;
  bananasClicked: number;
  goldenClicked: number;
  rottenClicked: number;
  coinsEarned: number;
}

// --- Event map ------------------------------------------------------------

export interface GameEvents {
  'run:start': { difficulty: Difficulty };
  'run:end': RunResult;
  'run:banana-clicked': { type: BananaType; points: number };
  'garden:harvest': { fruit: FruitType; energy: number };
  'garden:plant': { fruit: FruitType; slotIndex: number };
  'shop:buy-case': { caseType: CaseType };
  'shop:open-case': { caseType: CaseType; boost: BoostType };
  'boost:activate': { boost: BoostType };
  'boost:expire': { boost: BoostType };
  'scene:change': { to: SceneName; data?: unknown };
  'state:updated': Partial<GameState>;
}

// --- Scene context (injected into every scene) ----------------------------

export interface SceneContext {
  renderer: Renderer;
  input: InputHandler;
  state: StateManager;
  events: EventBus;
  assets: AssetLoader;
  canvas: HTMLCanvasElement;
}

import type {
  Difficulty,
  DifficultyConfig,
  FruitType,
  FruitConfig,
  CaseType,
  CaseConfig,
  BoostType,
  BoostConfig,
  BananaType,
  BananaConfig,
  GameState,
} from './types';

// --- Run ------------------------------------------------------------------

export const RUN_DURATION_MS = 60_000;
export const MAX_BOOSTS_PER_RUN = 3;
export const SUSPICIOUS_CPS = 20;
export const CHEAT_CPS = 30;

// --- Difficulty -----------------------------------------------------------

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    lifetime: 3000,
    maxBananas: 3,
    spawnInterval: 1200,
    hitboxSize: 80,
    coinMultiplier: 1,
    rottenChance: 0.10,
    goldenChance: 0.15,
  },
  medium: {
    lifetime: 1800,
    maxBananas: 5,
    spawnInterval: 800,
    hitboxSize: 60,
    coinMultiplier: 1.5,
    rottenChance: 0.15,
    goldenChance: 0.15,
  },
  hard: {
    lifetime: 1000,
    maxBananas: 8,
    spawnInterval: 400,
    hitboxSize: 45,
    coinMultiplier: 2.5,
    rottenChance: 0.25,
    goldenChance: 0.15,
  },
};

// --- Bananas --------------------------------------------------------------

export const BANANA_CONFIGS: Record<BananaType, BananaConfig> = {
  normal: { points: 1, lifetimeMultiplier: 1.0, sizeMultiplier: 1.0 },
  golden: { points: 5, lifetimeMultiplier: 0.7, sizeMultiplier: 0.85 },
  rotten: { points: -3, lifetimeMultiplier: 1.0, sizeMultiplier: 1.0 },
};

// --- Fruits ---------------------------------------------------------------

export const FRUIT_CONFIGS: Record<FruitType, FruitConfig> = {
  apple:       { cost: 10,  growthTime: 30_000,  energyYield: 1 },
  orange:      { cost: 25,  growthTime: 60_000,  energyYield: 3 },
  grape:       { cost: 50,  growthTime: 120_000, energyYield: 6 },
  mango:       { cost: 100, growthTime: 300_000, energyYield: 15 },
  dragonfruit: { cost: 250, growthTime: 600_000, energyYield: 40 },
};

export const GARDEN_INITIAL_SLOTS = 6;
export const GARDEN_MAX_SLOTS = 10;
export const GARDEN_EXTRA_SLOT_COSTS = [200, 500, 1000, 2000];
export const GARDEN_SPOIL_MULTIPLIER = 2; // fruit spoils after growthTime × this

// --- Cases ----------------------------------------------------------------

export const CASE_CONFIGS: Record<CaseType, CaseConfig> = {
  bronze: {
    cost: 50,
    minDrops: 1,
    maxDrops: 1,
    drops: [
      { boost: 'slowdown', weight: 30 },
      { boost: 'magnet', weight: 25 },
      { boost: 'shield', weight: 25 },
    ],
  },
  silver: {
    cost: 150,
    minDrops: 1,
    maxDrops: 2,
    drops: [
      { boost: 'slowdown', weight: 20 },
      { boost: 'magnet', weight: 20 },
      { boost: 'shield', weight: 15 },
      { boost: 'doublePoints', weight: 20 },
      { boost: 'freeze', weight: 15 },
      { boost: 'bananaRain', weight: 5 },
      { boost: 'goldenFever', weight: 5 },
    ],
  },
  gold: {
    cost: 400,
    minDrops: 2,
    maxDrops: 3,
    drops: [
      { boost: 'slowdown', weight: 10 },
      { boost: 'magnet', weight: 10 },
      { boost: 'shield', weight: 10 },
      { boost: 'doublePoints', weight: 20 },
      { boost: 'freeze', weight: 15 },
      { boost: 'bananaRain', weight: 15 },
      { boost: 'goldenFever', weight: 20 },
    ],
  },
};

// --- Boosts ---------------------------------------------------------------

export const BOOST_CONFIGS: Record<BoostType, BoostConfig> = {
  slowdown:     { rarity: 'common', description: 'Бананы исчезают на 30% медленнее',           durationMs: null },
  magnet:       { rarity: 'common', description: 'Автоклик бананов в радиусе 50px от курсора', durationMs: 15_000 },
  shield:       { rarity: 'common', description: 'Защита от одного гнилого банана',            durationMs: null },
  doublePoints: { rarity: 'rare',   description: '×2 множитель очков',                         durationMs: 20_000 },
  freeze:       { rarity: 'rare',   description: 'Все бананы замирают на экране',              durationMs: 10_000 },
  bananaRain:   { rarity: 'epic',   description: '+50% частота появления бананов',             durationMs: null },
  goldenFever:  { rarity: 'epic',   description: 'Шанс золотого банана → 40%',                durationMs: null },
};

// --- Initial state --------------------------------------------------------

export const INITIAL_COINS = 100;
export const INITIAL_ENERGY = 5;

export function createInitialState(): GameState {
  const slots = Array.from({ length: GARDEN_MAX_SLOTS }, (_, i) => ({
    unlocked: i < GARDEN_INITIAL_SLOTS,
    fruit: null,
    plantedAt: null,
  }));

  const boosts = Object.fromEntries(
    (Object.keys(BOOST_CONFIGS) as BoostType[]).map((k) => [k, 0]),
  ) as Record<BoostType, number>;

  return {
    coins: INITIAL_COINS,
    energy: INITIAL_ENERGY,
    totalRuns: 0,
    bestScore: { easy: 0, medium: 0, hard: 0 },
    garden: { slots },
    inventory: { boosts },
    settings: { soundEnabled: true, musicEnabled: true },
  };
}

// --- UI / Colors ----------------------------------------------------------

export const COLORS = {
  background: '#1a1a2e',
  primary: '#FFD700',
  secondary: '#4CAF50',
  accent: '#87CEEB',
  danger: '#e74c3c',
  dark: '#16213e',
  panel: 'rgba(22, 33, 62, 0.9)',
  panelBorder: 'rgba(255, 215, 0, 0.3)',
  textPrimary: '#ffffff',
  textSecondary: '#aaaacc',
  buttonNormal: '#2d6a4f',
  buttonHover: '#40916c',
  buttonPressed: '#1b4332',
  buttonDisabled: '#555555',
} as const;

export const FONTS = {
  title: 'bold 48px sans-serif',
  heading: 'bold 32px sans-serif',
  body: '20px sans-serif',
  small: '16px sans-serif',
  hud: 'bold 24px sans-serif',
} as const;

import { Game } from './game';
import { MenuScene } from './scenes/MenuScene';
import { RunScene } from './scenes/RunScene';
import { GardenScene } from './scenes/GardenScene';
import { CaseShopScene } from './scenes/CaseShopScene';
import { ResultsScene } from './scenes/ResultsScene';
import { DifficultyScene } from './scenes/DifficultyScene';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
if (!canvas) throw new Error('Canvas element not found');

const game = new Game(canvas);

game.scenes.register('menu', (ctx) => new MenuScene(ctx));
game.scenes.register('run', (ctx) => new RunScene(ctx));
game.scenes.register('garden', (ctx) => new GardenScene(ctx));
game.scenes.register('caseShop', (ctx) => new CaseShopScene(ctx));
game.scenes.register('results', (ctx) => new ResultsScene(ctx));
game.scenes.register('difficulty', (ctx) => new DifficultyScene(ctx));

game.start('menu');

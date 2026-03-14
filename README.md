# Banana Rush

Браузерная кликер-игра на TypeScript + HTML5 Canvas + Vite.

## Быстрый старт

```bash
npm install
npm run dev
```

Откроется `http://localhost:5173` с рабочим главным меню.

## Структура проекта

```
src/
  main.ts              — точка входа, регистрация сцен
  game.ts              — game loop (requestAnimationFrame + delta time)
  types.ts             — ВСЕ общие типы и интерфейсы (контракты)
  constants.ts         — конфигурации сложности, фруктов, кейсов, бустов, цвета
  core/
    Scene.ts           — абстрактный базовый класс сцены
    SceneManager.ts    — регистрация и переключение сцен
    EventBus.ts        — типизированный pub/sub (GameEvents)
    StateManager.ts    — центральный стейт + localStorage
    InputHandler.ts    — единый mouse/touch ввод
    Renderer.ts        — обёртка Canvas2D
    AssetLoader.ts     — предзагрузка изображений и звуков
  scenes/              — по одному файлу на каждый экран
  systems/             — игровые системы (спавнер, бусты, сад, аудио, частицы)
  entities/            — игровые сущности (Banana, Fruit, Boost, Case)
  ui/                  — Canvas UI-компоненты (Button, Panel, Modal, ProgressBar)
```

## Архитектура

Проект использует Scene-based архитектуру. Каждый экран — наследник `Scene`, получающий `SceneContext` с доступом к renderer, input, state, events и assets.

### SceneContext

```typescript
interface SceneContext {
  renderer: Renderer;
  input: InputHandler;
  state: StateManager;
  events: EventBus;
  assets: AssetLoader;
  canvas: HTMLCanvasElement;
}
```

### Коммуникация между модулями

Все модули общаются через `EventBus`. Полный список событий — в `types.ts → GameEvents`. Примеры:

- `run:end` — забег завершён, данные результатов
- `garden:harvest` — урожай собран
- `scene:change` — переключение сцены
- `state:updated` — стейт изменился

### Жизненный цикл сцены

```
init() → onEnter(data?) → [update(dt) + render(rc)]* → onExit() → [может onEnter снова]
```

## Распределение задач

| # | Ветка | Файлы | Задача |
|---|-------|-------|--------|
| 1 | `feature/menu` | `scenes/MenuScene.ts` | Финальное главное меню |
| 2 | `feature/run` | `scenes/RunScene.ts`, `systems/BananaSpawner.ts`, `entities/Banana.ts` | Основной забег: спавн, клики, очки |
| 3 | `feature/garden` | `scenes/GardenScene.ts`, `systems/GardenSystem.ts`, `entities/Fruit.ts` | Сад: грядки, рост, урожай |
| 4 | `feature/cases` | `scenes/CaseShopScene.ts`, `systems/CaseSystem.ts`, `entities/Case.ts` | Магазин кейсов |
| 5 | `feature/results` | `scenes/ResultsScene.ts` | Экран результатов |
| 6 | `feature/difficulty` | `scenes/DifficultyScene.ts` | Выбор сложности + бустов перед забегом |
| 7 | `feature/boosts` | `systems/BoostSystem.ts`, `entities/Boost.ts` | Система бустов |
| 8 | `feature/audio` | `systems/AudioSystem.ts` | Звуки и музыка |
| 9 | `feature/vfx` | `systems/ParticleSystem.ts` | Частицы и визуальные эффекты |
| 10 | `feature/hud` | `ui/HUD.ts`, `systems/TimerSystem.ts` | HUD забега: таймер, счёт, бусты |

## Как вести разработку

1. Создай ветку от `main`: `git checkout -b feature/<module-name>`
2. Работай в **своих файлах** — они уже содержат stub с TODO-комментариями
3. Используй `types.ts` и `constants.ts` как источник истины для типов и конфигов
4. Общайся с другими модулями через `EventBus` (не прямые импорты сцен)
5. Перед PR убедись: `npx tsc --noEmit` проходит без ошибок

## Ключевые правила

- **Не меняй** `types.ts`, `constants.ts` и файлы в `core/` без согласования
- Все числовые балансовые параметры — в `constants.ts`
- Стейт изменяется только через `StateManager.updateState()`
- Навигация между сценами — только через `events.emit('scene:change', { to: '...' })`

## Сборка

```bash
npm run build    # продакшен сборка в dist/
npm run preview  # предпросмотр сборки
```

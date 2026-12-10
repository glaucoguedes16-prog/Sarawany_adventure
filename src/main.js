import { AssetLoader } from './systems/AssetLoader.js';
import { InputSystem } from './systems/InputSystem.js';
import { AudioSystem } from './audio/AudioSystem.js';
import { SaveSystem } from './systems/SaveSystem.js';
import { GameEngine } from './scenes/GameEngine.js';

async function bootstrap() {
  const loadingScreen = document.getElementById('loadingScreen');
  const loadingBar = document.getElementById('loadingBar');
  const loadingText = document.getElementById('loadingText');
  const canvas = document.getElementById('gameCanvas');

  const loader = new AssetLoader();
  const assets = await loader.loadAll((pct) => {
    if (loadingBar) loadingBar.style.width = `${pct}%`;
    if (loadingText) loadingText.textContent = `Carregando recursos (${pct}%)`;
  });

  const settings = SaveSystem.getSettings();
  const input = new InputSystem();
  const audio = new AudioSystem(settings);
  const engine = new GameEngine(canvas, assets, input, audio);

  if (loadingScreen) {
    loadingScreen.classList.add('hidden');
  }

  // Register Service Worker for PWA offline support
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    engine.update(dt);
    engine.render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

bootstrap();

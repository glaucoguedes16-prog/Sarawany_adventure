const CACHE_NAME = 'sarawany-bio-v2.0.1';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './src/main.js',
  './src/data/biomes.js',
  './src/data/species.js',
  './src/data/items.js',
  './src/data/missions.js',
  './src/data/dialogues.js',
  './src/systems/SaveSystem.js',
  './src/systems/AssetLoader.js',
  './src/systems/InputSystem.js',
  './src/audio/AudioSystem.js',
  './src/physics/PhysicsEngine.js',
  './src/characters/Sarawany.js',
  './src/characters/Entities.js',
  './src/levels/LevelRenderer.js',
  './src/ui/HUD.js',
  './src/scenes/GameEngine.js',
  './assets/ui/logo.png',
  './assets/characters/sarawany_portrait.png',
  './assets/characters/sarawany_spritesheet.png',
  './assets/characters/sarawany_animations.json',
  './assets/characters/sarawany_expressions.png',
  './assets/characters/npc_portraits.png',
  './assets/characters/npcs_spritesheet.png',
  './assets/animals/fauna_spritesheet.png',
  './assets/environments/tileset_biomes.png',
  './assets/objects/items_spritesheet.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/favicon-32.png',
  './assets/audio/lofi_forest_theme.wav',
  './assets/audio/sfx_jump.wav',
  './assets/audio/sfx_land.wav',
  './assets/audio/sfx_collect.wav',
  './assets/audio/sfx_discovery.wav',
  './assets/audio/sfx_camera.wav',
  './assets/audio/sfx_hurt.wav',
  './assets/audio/sfx_victory.wav'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

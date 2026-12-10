# Sarawany Adventure: Biology in Practice (v2.0)

Jogo 2D Pixel Art educativo de plataforma, aventura e pesquisa biológica de campo protagonizado por **Sarawany**, uma jovem pesquisadora de estilo gótico-botânico equipada com mochila de expedição, frascos de reagentes, lupa de campo 20x, câmera científica e diário biológico.

## Novidades da Versão 2.0
- **Prólogo Jogável — Comunidade Tancredo - Rocinha (`PRÓLOGO`)**: Cenário urbano acolhedor com arquitetura comunitária, horta comunitária, praça, corredor verde, moradores interativos (Dona Maria, Seu Chico, Lucas e Dra. Helena), itens acadêmicos da UEPB, Check-in Científico e embarque direto para a **Fase 1: Trilha da Mata Atlântica**.
- **Sistema de Diálogos RPG Completo**: Caixa de diálogo com retratos duplos (Sarawany à esquerda e interlocutor à direita a partir de `npc_portraits.png`), destaque dinâmico de quem está falando, animação de texto estilo máquina de escrever com efeitos sonoros, **7 expressões faciais da Sarawany** (`sarawany_expressions.png`) e **escolhas interativas** com impacto na pesquisa.
- **HUD Superior Consolidado**: Vitalidade (HP), Energia (EN), Objetivo Atual, barra de progresso da missão, contadores e inventário rápido integrados na barra superior, mantendo a área de jogo livre.
- **Controles Multi-Touch Android Ampliados**: Botões ergonômicos com suporte simultâneo a movimentação e pulo, feedback visual imediato, `safe-area-inset` e alternância rápida pelo HUD (`🎮`).
- **Salvamento Multi-Slot & Exportação JSON**: Preserva fase atual, fases desbloqueadas e concluídas, progresso das missões, inventário, espécies catalogadas e histórico de conversas.

## Estrutura do Projeto
- `index.html`, `styles.css`: Interface responsiva, HUD superior pixel-art, Diário de Campo (26 espécies), Mochila/Laboratório e controles virtuais multi-touch.
- `manifest.json`, `service-worker.js`: Suporte completo a **PWA** instalável e cache offline compatível com **GitHub Pages**.
- `src/data/`: Catálogo do Prólogo + 8 biomas (`biomes.js`), 26 espécies catalogáveis (`species.js`), itens e ferramentas (`items.js`), missões e quizzes científicos (`missions.js`) e diálogos RPG ramificados (`dialogues.js`).
- `src/characters/`: Máquina de estados da Sarawany (`Sarawany.js`) e fauna/coletáveis (`Entities.js`).
- `src/levels/`: Renderizador híbrido urbano e natural com parallax e partículas (`LevelRenderer.js`).
- `src/physics/`: Motor de física 2D AABB (`PhysicsEngine.js`).
- `src/audio/`: Sistema de áudio híbrido Web Audio API + trilha ambiente comunitária/florestal e SFX (`AudioSystem.js`).
- `src/systems/`: Salvamento multi-slot + exportação JSON (`SaveSystem.js`), carregador de assets (`AssetLoader.js`) e controles Teclado/Multi-Touch (`InputSystem.js`).
- `capacitor.config.json`, `android/`, `.github/workflows/build-android-apk.yml`: Empacotamento Android via Capacitor e build automatizado de APK no GitHub Actions.

## Como Executar
- **Web / GitHub Pages / PWA:** Sirva a raiz do projeto (`sarawany-adventure/`) com qualquer servidor HTTP estático (ex.: `npx http-server . -p 8080`) ou publique diretamente no GitHub Pages.
- **Android APK:** Execute `npm install && npm run android:debug` ou utilize o workflow `.github/workflows/build-android-apk.yml`.

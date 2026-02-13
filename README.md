# 🔥 A Fogueira 

> Um jogo de sobrevivência minimalista inspirado em mecânicas de
> gerenciamento de recursos, feito com **Phaser 3** e projetado para
> rodar na **web e WebView mobile**.

------------------------------------------------------------------------

## ✨ Features

-   🔥 Sistema de fogueira com múltiplas intensidades
-   🌧️ Evento dinâmico de chuva
-   🪵 Coleta de recursos (madeira, comida, água, ervas, pano)
-   🧪 Sistema de combinação (craft)
-   ❤️ Sistema de vida
-   🍗 Sistema de fome
-   ❄️ Sistema de frio
-   🎒 Inventário completo com uso de itens
-   💀 Sistema de morte e reinício
-   📱 Compatível com WebView (Flutter, Android, iOS)
-   🌐 100% Web

------------------------------------------------------------------------

## 🧱 Estrutura do projeto

    /game
    │
    ├── assets/
    │   ├── audio/
    │   └── icons/
    │
    ├── core/
    │   ├── ActionLogConfig
    │   ├── AudioConfig.js
    │   ├── EventBus.js
    │   ├── GameConfig.js
    │   └── GameState.js
    │
    ├── scenes/
    │   ├── LoadingScene.js
    │   ├── MainScene.js
    │   └── StartScene.js.js
    │
    ├── systems/
    │   ├── AreaSearchSystem.js
    │   ├── AudioSystem.js
    │   ├── ColdSystem.js
    │   ├── FireSystem.js
    │   ├── FoodSystem.js
    │   ├── HealthSystem.js
    │   ├── HungerSystem.js
    │   ├── LifeRegenSystem.js
    │   ├── RainSystem.js
    │   ├── ThirstSystem.js
    │   ├── TimeSystem.js
    │   ├── WaterSystem.js
    │   └── WoodSystem.js
    │
    ├── ui/
    │   ├── ActionButtonUI.js
    │   ├── ActionLogUI.js
    │   ├── AreaSearchUI.js
    │   ├── DeathUI.js
    │   ├── FireUI.js
    │   ├── FoodUI.js
    │   ├── InventoryUI.js
    │   ├── StatusUI.js
    │   ├── WaterUI.js
    │   └── WoodUI.js
    │
    └── main.js

------------------------------------------------------------------------

## ▶️ Executar localmente

### Node

    npx serve .

------------------------------------------------------------------------

------------------------------------------------------------------------

## ⚙️ Configuração global

Arquivo:

    core/GameConfig.js

Você pode alterar:

-   tempos
-   cooldowns
-   recursos iniciais
-   posições da UI
-   dano
-   fome
-   vida

------------------------------------------------------------------------

## 🧠 Arquitetura

Arquitetura baseada em:

-   Systems → lógica
-   UI → interface
-   State → dados globais
-   EventBus → comunicação desacoplada

------------------------------------------------------------------------

## 🛠 Tecnologias

-   Phaser 3
-   JavaScript ES6
-   HTML5 Canvas

------------------------------------------------------------------------

## 🚀 Roadmap

-   crafting expandido
-   salvamento
-   mapa explorável
-   NPCs
-   ciclo dia/noite

------------------------------------------------------------------------

## 📜 Licença

MIT

------------------------------------------------------------------------

## 👨‍💻 Autor

Criado com Phaser 3.

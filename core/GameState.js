import { GameConfig } from "./GameConfig.js";

export const GameState = {

  inventory: {},
  fire: {},
  rain: {},
  wood: {},
  action: {},
  status: {},
  time: {}

};


export function resetGameState() {

  GameState.inventory = {
    wood: GameConfig.startingResources.wood ?? 0,
    food: GameConfig.food.starting ?? 0,
    water: GameConfig.water.starting ?? 0,
    herb: 0,
    cloth: 0,
    can: 0,
    bandage: 0
  };

  GameState.fire = {
    state: "off",
    endTime: null
  };

  GameState.rain = {
    active: false,
    endTime: null
  };

  GameState.wood = {
    collecting: false,
    endTime: null
  };

  GameState.action = {
    busy: false
  };

  GameState.status = {
    health: GameConfig.status.health.starting ?? 100,
    hunger: GameConfig.status.hunger.starting ?? 100,
    thirst: GameConfig.status.thirst.starting ?? 100,
    dead: false
  };

  GameState.time = {
    day: 0,
    hour: 0,
    minute: 0,
    elapsedMs: 0,
    survivedDays: 0,
    survivedHours: 0
  };

}


// CRÍTICO: inicializar automaticamente ao carregar o módulo
resetGameState();

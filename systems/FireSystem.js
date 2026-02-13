import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import { GameConfig } from "../core/GameConfig.js";


const FIRE_DURATION = GameConfig.fire.duration;
const STEP = GameConfig.fire.stepDuration;
const WOOD_COST = GameConfig.fire.woodCost;


export class FireSystem {

  constructor(scene, background) {
    this.scene = scene;
    this.background = background;
  }

  canStart() {
    return (
      !GameState.rain.active &&
      !GameState.wood.collecting &&
      GameState.inventory.wood >= WOOD_COST &&
      GameState.fire.state === "off"
    );
  }

  start() {
    if (!this.canStart()) return;

    GameState.inventory.wood -= WOOD_COST;

    GameState.fire.state = "high";
    GameState.fire.endTime = Date.now() + FIRE_DURATION;

    this.background.setTexture("fire_high");

    this.scene.time.delayedCall(STEP, () => this.medium());
    this.scene.time.delayedCall(STEP * 2, () => this.low());
    this.scene.time.delayedCall(STEP * 3, () => this.off());

    EventBus.emit("inventoryChanged");
    EventBus.emit("fireStarted");
  }

  medium() {
    if (GameState.rain.active) return;

    GameState.fire.state = "medium";
    this.background.setTexture("fire_medium");
  }

  low() {
    if (GameState.rain.active) return;

    GameState.fire.state = "low";
    this.background.setTexture("fire_low");
  }

  off() {
    GameState.fire.state = "off";
    GameState.fire.endTime = null;

    this.background.setTexture("fire_off");

    EventBus.emit("fireStopped");
  }
}

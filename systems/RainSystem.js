import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class RainSystem {

  constructor(scene) {
    this.scene = scene;
    this.startCycle();
  }

  startCycle() {
    this.scene.time.addEvent({
      delay: GameConfig.rain.interval,
      loop: true,
      callback: () => this.startRain()
    });
  }

  startRain() {
    if (GameState.status.dead) return;
    if (GameState.rain.active) return;

    GameState.rain.active = true;
    GameState.rain.endTime = Date.now() + GameConfig.rain.duration;

    EventBus.emit("rainStarted");

    this.scene.time.delayedCall(
      GameConfig.rain.duration,
      () => this.stopRain()
    );
  }

  stopRain() {
    if (!GameState.rain.active) return;

    GameState.rain.active = false;
    GameState.rain.endTime = null;

    EventBus.emit("rainStopped");
  }
}

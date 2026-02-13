import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";

export class HealthSystem {

  constructor(scene) {
    this.scene = scene;
  }

  damage(amount) {

    if (GameState.status.dead) return;

    GameState.status.health -= amount;

    if (GameState.status.health <= 0) {

      GameState.status.health = 0;
      GameState.status.dead = true;

      EventBus.emit("playerDied");

      this.scene.time.removeAllEvents();

    }

    EventBus.emit("healthChanged");

  }


  heal(amount) {

    if (GameState.status.dead) return;

    GameState.status.health += amount;

    if (GameState.status.health > 100)
      GameState.status.health = 100;

    EventBus.emit("healthChanged");
  }
}

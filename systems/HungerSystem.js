import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class HungerSystem {

  constructor(scene, healthSystem) {

    this.scene = scene;
    this.healthSystem = healthSystem;
    this.damageTimer = null;
    this.startDecay();
  }

  startDecay() {
    this.scene.time.addEvent({
      delay: GameConfig.status.hunger.decayInterval,
      loop: true,

      callback: () => {
        if (GameState.status.dead) return;

        const previousHunger = GameState.status.hunger;

        GameState.status.hunger -=
          GameConfig.status.hunger.decayAmount;

        if (GameState.status.hunger <= 0) {
          GameState.status.hunger = 0;

          this.startDamage();
        }

        if (
          GameState.status.hunger < 30 &&
          GameState.status.hunger < previousHunger
        ) {
          EventBus.emit("hungerLow");
        }

        EventBus.emit("hungerChanged");
      }
    });
  }

  startDamage() {
    if (this.damageTimer) return;

    this.damageTimer = this.scene.time.addEvent({
      delay: GameConfig.status.hunger.damageInterval,
      loop: true,

      callback: () => {
        if (GameState.status.dead) {
          this.stopDamage();
          return;
        }

        if (GameState.status.hunger > 0) {
          this.stopDamage();
          return;
        }

        this.healthSystem.damage(
          GameConfig.status.hunger.damageAmount
        );
      }
    });
  }

  stopDamage() {
    if (!this.damageTimer) return;

    this.damageTimer.remove(false);
    this.damageTimer = null;
  }
}

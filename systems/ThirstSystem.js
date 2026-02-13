import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class ThirstSystem {

  constructor(scene, healthSystem) {
    this.scene = scene;
    this.healthSystem = healthSystem;
    this.damageTimer = null;
    this.startDecay();
  }

  startDecay() {
    this.scene.time.addEvent({
      delay: GameConfig.status.thirst.decayInterval,
      loop: true,

      callback: () => {
        if (GameState.status.dead) return;

        const previousThirst = GameState.status.thirst;

        GameState.status.thirst -=
          GameConfig.status.thirst.decayAmount;

        if (GameState.status.thirst <= 0) {
          GameState.status.thirst = 0;
          this.startDamage();
        }

        if (
          GameState.status.thirst < 30 &&
          GameState.status.thirst < previousThirst
        ) {
          EventBus.emit("thirstLow");
        }

        EventBus.emit("thirstChanged");
      }
    });
  }

  startDamage() {
    if (this.damageTimer) return;

    this.damageTimer = this.scene.time.addEvent({
      delay: GameConfig.status.thirst.damageInterval,
      loop: true,

      callback: () => {
        if (GameState.status.dead) {
          this.stopDamage();
          return;
        }

        if (GameState.status.thirst > 0) {
          this.stopDamage();
          return;
        }

        this.healthSystem.damage(
          GameConfig.status.thirst.damageAmount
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

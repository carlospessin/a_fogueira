import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class WaterSystem {

  constructor(scene, healthSystem) {
    this.scene = scene;
    this.healthSystem = healthSystem;
    this.searchTimer = null;
    this.searchEndTime = null;
  }

  search() {
    if (this.searchTimer) return;
    if (GameState.action.busy) return;

    GameState.action.busy = true;

    const cooldown = GameConfig.water.searchCooldown;
    this.searchEndTime = Date.now() + cooldown;

    EventBus.emit("actionStarted");
    EventBus.emit("waterSearchStarted");

    this.searchTimer = this.scene.time.delayedCall(
      cooldown,
      () => {
        const foundWater = Math.random() >= GameConfig.water.noFindChance;
        let amount = 0;

        if (foundWater) {
          amount = Phaser.Math.Between(
            GameConfig.water.minFind,
            GameConfig.water.maxFind
          );
          GameState.inventory.water += amount;
        }

        this.searchTimer = null;
        this.searchEndTime = null;
        GameState.action.busy = false;

        EventBus.emit("inventoryChanged");
        if (foundWater) {
          EventBus.emit("waterSearchFinished", { amount });
        } else {
          EventBus.emit("waterNothingFound");
        }
        EventBus.emit("actionFinished");
      }
    );
  }

  drink() {
    if (GameState.inventory.water <= 0) return;

    GameState.inventory.water -= 1;

    GameState.status.thirst += GameConfig.water.thirstRestore;

    if (GameState.status.thirst > GameConfig.status.thirst.max) {
      GameState.status.thirst = GameConfig.status.thirst.max;
    }

    this.healthSystem.damage(GameConfig.water.dirtyDamage);

    EventBus.emit("inventoryChanged");
    EventBus.emit("thirstChanged");
    EventBus.emit("waterDrank");
  }
}

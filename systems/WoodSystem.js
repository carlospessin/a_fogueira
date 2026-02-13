import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import { GameConfig } from "../core/GameConfig.js";

export class WoodSystem {

  constructor(scene, healthSystem) {
    this.scene = scene;
    this.healthSystem = healthSystem;
  }

  collect() {
    if (GameState.action.busy) return;

    GameState.action.busy = true;
    GameState.wood.collecting = true;

    // IMPORTANTE: definir tempo final
    GameState.wood.endTime =
      Date.now() + GameConfig.wood.cooldown;

    EventBus.emit("actionStarted");
    EventBus.emit("woodStarted");

    if (Math.random() < GameConfig.events.stumbleChance) {
      const damage = GameConfig.events.stumbleDamage;
      this.healthSystem.damage(damage);
      EventBus.emit("actionStumble", { resource: "madeira", amount: damage });
    }

    this.scene.time.delayedCall(
      GameConfig.wood.cooldown,

      () => {
        const foundWood = Math.random() >= GameConfig.wood.noFindChance;
        let amount = 0;

        if (foundWood) {
          amount = Phaser.Math.Between(
            GameConfig.wood.minCollect,
            GameConfig.wood.maxCollect
          );
          GameState.inventory.wood += amount;
        }

        GameState.wood.collecting = false;
        GameState.action.busy = false;

        // limpar timer
        GameState.wood.endTime = null;

        EventBus.emit("inventoryChanged");
        if (foundWood) {
          EventBus.emit("woodFinished", { amount });
        } else {
          EventBus.emit("woodNothingFound");
        }
        EventBus.emit("actionFinished");

        if (Math.random() < GameConfig.wood.thornChance) {
          const damage = GameConfig.wood.thornDamage;

          this.healthSystem.damage(damage);

          EventBus.emit("woodThornCut", { amount: damage });
        }
      }
    );
  }
}

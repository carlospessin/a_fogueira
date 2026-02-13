import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class FoodSystem {

    constructor(scene, healthSystem) {
        this.scene = scene;
        this.healthSystem = healthSystem;
        this.searchTimer = null;
    }

    canSearch() {
        return !this.searchTimer;
    }

    search() {
        if (this.searchTimer) return;
        if (GameState.action.busy) return;

        GameState.action.busy = true;

        const cooldown = GameConfig.food.searchCooldown;

        this.searchEndTime = Date.now() + cooldown;

        EventBus.emit("actionStarted");
        EventBus.emit("foodSearchStarted");

        if (Math.random() < GameConfig.events.stumbleChance) {
            const damage = GameConfig.events.stumbleDamage;
            this.healthSystem.damage(damage);
            EventBus.emit("actionStumble", { resource: "alimento", amount: damage });
        }

        this.searchTimer = this.scene.time.delayedCall(

            cooldown,

            () => {
                const amount = Phaser.Math.Between(
                    GameConfig.food.minFind,
                    GameConfig.food.maxFind
                );

                GameState.inventory.food += amount;

                this.searchTimer = null;
                this.searchEndTime = null;

                GameState.action.busy = false;

                EventBus.emit("inventoryChanged");
                EventBus.emit("foodSearchFinished", { amount });
                EventBus.emit("actionFinished");

                if (Math.random() < GameConfig.wood.thornChance) {
                    const damage = GameConfig.wood.thornDamage;

                    this.healthSystem.damage(damage);

                    EventBus.emit("foodThornCut", { amount: damage });
                }
            }
        );
    }



    consume() {
        if (GameState.inventory.food <= 0) return;

        GameState.inventory.food -= 1;

        GameState.status.hunger +=
            GameConfig.food.hungerRestore;

        if (GameState.status.hunger > GameConfig.status.hunger.max)
            GameState.status.hunger = GameConfig.status.hunger.max;

        EventBus.emit("inventoryChanged");
        EventBus.emit("hungerChanged");
        EventBus.emit("foodConsumed");
    }
}

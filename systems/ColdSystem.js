import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class ColdSystem {

    constructor(scene, healthSystem) {

        this.scene = scene;
        this.healthSystem = healthSystem;

        this.timer = scene.time.addEvent({

            delay: GameConfig.cold.damageInterval,

            loop: true,

            callback: () => {

                if (GameState.status.dead) return;

                if (GameState.fire.state === "off") {

                    this.healthSystem.damage(
                        GameConfig.cold.damageAmount
                    );

                    EventBus.emit("coldDamage", {
                        amount: GameConfig.cold.damageAmount
                    });

                }

            }

        });

    }

    start() {

        this.timer = this.scene.time.addEvent({

            delay: GameConfig.cold.damageInterval,

            loop: true,

            callback: () => {

                if (GameState.status.dead) return;

                // se fogueira está apagada
                if (GameState.fire.state === "off") {

                    this.healthSystem.damage(
                        GameConfig.cold.damageAmount
                    );

                    EventBus.emit("coldDamage", {
                        amount: GameConfig.cold.damageAmount
                    });

                }

            }

        });

    }

}

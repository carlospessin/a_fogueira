import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";

export class LifeRegenSystem {

  constructor(scene, healthSystem) {
    this.scene = scene;
    this.healthSystem = healthSystem;

    this.scene.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => this.tick()
    });
  }

  tick() {
    if (GameState.status.dead) return;

    if (
      GameState.status.hunger === 100 &&
      GameState.status.thirst === 100 &&
      GameState.status.health < GameConfig.status.health.max
    ) {
      this.healthSystem.heal(1);
    }
  }
}

import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class AreaSearchSystem {

  constructor(scene) {
    this.scene = scene;
    this.searchTimer = null;
    this.searchEndTime = null;
  }

  search() {
    if (this.searchTimer) return;
    if (GameState.action.busy) return;

    GameState.action.busy = true;

    const cooldown = GameConfig.areaSearch.cooldown;
    this.searchEndTime = Date.now() + cooldown;

    EventBus.emit("actionStarted");
    EventBus.emit("areaSearchStarted");

    this.searchTimer = this.scene.time.delayedCall(
      cooldown,
      () => {
        const foundHerb = Math.random() < GameConfig.areaSearch.herbChance;
        const foundCloth = Math.random() < GameConfig.areaSearch.clothChance;
        const foundCan = Math.random() < GameConfig.areaSearch.canChance;

        if (foundHerb) {
          GameState.inventory.herb += 1;
          EventBus.emit("areaSearchFoundHerb", {
            amount: 1
          });
        }

        if (foundCloth) {
          GameState.inventory.cloth += 1;
          EventBus.emit("areaSearchFoundCloth", { amount: 1 });
        }

        if (foundCan) {
          GameState.inventory.can += 1;
          EventBus.emit("areaSearchFoundCan", { amount: 1 });
        }

        if (!foundHerb && !foundCloth && !foundCan) {
          EventBus.emit("areaSearchNothing");
        }

        GameState.action.busy = false;
        this.searchTimer = null;
        this.searchEndTime = null;

        EventBus.emit("inventoryChanged");
        EventBus.emit("areaSearchFinished", {
          foundHerb,
          foundCloth,
          foundCan
        });
        EventBus.emit("actionFinished");
      }
    );
  }
}

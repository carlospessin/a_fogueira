import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import {
  createActionButton,
  ACTION_BUTTON_SIZE,
  setActionButtonActive,
  setActionButtonEnabled
} from "./ActionButtonUI.js";

export class FoodUI {

  constructor(scene, foodSystem) {
    this.scene = scene;
    this.foodSystem = foodSystem;

    this.searchButton = createActionButton(scene, {
      iconKey: "icon_food",
      tooltip: "Procurar alimento",
      onClick: () => {
        if (GameState.action.busy) return;
        this.foodSystem.search();
      }
    });
    this.timerText = scene.add.text(0, 0, "", {
      fontSize: "18px",
      color: "#fff"
    });

    scene.events.on("update", () => this.updateTimer());

    EventBus.on("foodSearchStarted", () => this.update());
    EventBus.on("foodSearchFinished", () => this.update());
    EventBus.on("actionStarted", () => this.update());
    EventBus.on("actionFinished", () => this.update());

    this.update();
  }

  setPosition(x, y) {
    this.searchButton.setPosition(x, y);
    this.timerText
      .setPosition(x, y + ACTION_BUTTON_SIZE / 2 + 6)
      .setOrigin(0.5, 0);
  }

  update() {
    setActionButtonActive(this.searchButton, !!this.foodSystem.searchEndTime);

    if (GameState.action.busy || this.foodSystem.searchTimer) {
      setActionButtonEnabled(this.searchButton, false);
      return;
    }

    setActionButtonEnabled(this.searchButton, true);
  }

  updateTimer() {
    if (!this.foodSystem.searchEndTime) {
      this.timerText.setText("");
      return;
    }

    const remaining = this.foodSystem.searchEndTime - Date.now();

    if (remaining <= 0) {
      this.timerText.setText("");
      return;
    }

    this.timerText.setText(this.formatTime(remaining));
  }

  formatTime(ms) {
    const total = Math.ceil(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;

    return `${m}:${s.toString().padStart(2, "0")}`;
  }
}

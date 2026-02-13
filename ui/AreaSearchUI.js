import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import {
  createActionButton,
  ACTION_BUTTON_SIZE,
  setActionButtonActive,
  setActionButtonEnabled
} from "./ActionButtonUI.js";

export class AreaSearchUI {

  constructor(scene, areaSearchSystem) {
    this.scene = scene;
    this.areaSearchSystem = areaSearchSystem;

    this.button = createActionButton(scene, {
      iconKey: "icon_explore",
      tooltip: "Vasculhar area",
      onClick: () => {
        if (GameState.action.busy) return;
        this.areaSearchSystem.search();
      }
    });
    this.timerText = scene.add.text(0, 0, "", {
      fontSize: "18px",
      color: "#fff"
    });

    EventBus.on("areaSearchStarted", () => this.update());
    EventBus.on("areaSearchFinished", () => this.update());
    EventBus.on("actionStarted", () => this.update());
    EventBus.on("actionFinished", () => this.update());

    scene.events.on("update", () => this.updateTimer());

    this.update();
  }

  setPosition(x, y) {
    this.button.setPosition(x, y);
    this.timerText
      .setPosition(x, y + ACTION_BUTTON_SIZE / 2 + 6)
      .setOrigin(0.5, 0);
  }

  update() {
    setActionButtonActive(this.button, !!this.areaSearchSystem.searchEndTime);

    if (GameState.action.busy || this.areaSearchSystem.searchTimer) {
      setActionButtonEnabled(this.button, false);
      return;
    }

    setActionButtonEnabled(this.button, true);
  }

  updateTimer() {
    if (!this.areaSearchSystem.searchEndTime) {
      this.timerText.setText("");
      return;
    }

    const remaining = this.areaSearchSystem.searchEndTime - Date.now();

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

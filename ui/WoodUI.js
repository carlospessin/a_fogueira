import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import {
  createActionButton,
  ACTION_BUTTON_SIZE,
  setActionButtonActive,
  setActionButtonEnabled
} from "./ActionButtonUI.js";

export class WoodUI {

  constructor(scene, woodSystem) {
    this.scene = scene;
    this.woodSystem = woodSystem;

    this.button = createActionButton(scene, {
      iconKey: "icon_wood",
      tooltip: "Coletar madeira",
      onClick: () => {
        if (GameState.action.busy) return;
        this.woodSystem.collect();
      }
    });
    this.timerText = scene.add.text(0, 0, "", {
      fontSize: "18px",
      color: "#fff"
    });

    EventBus.on("woodStarted", () => this.update());
    EventBus.on("woodFinished", () => this.update());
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
    setActionButtonActive(this.button, !!GameState.wood.endTime);

    if (GameState.action.busy || GameState.wood.collecting) {
      setActionButtonEnabled(this.button, false);
      return;
    }

    setActionButtonEnabled(this.button, true);
  }

  updateTimer() {
    if (!GameState.wood.endTime) {
      this.timerText.setText("");
      return;
    }

    const remaining = GameState.wood.endTime - Date.now();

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

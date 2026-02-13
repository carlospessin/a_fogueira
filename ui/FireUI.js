import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import {
  createActionButton,
  ACTION_BUTTON_SIZE,
  setActionButtonActive,
  setActionButtonEnabled
} from "./ActionButtonUI.js";

export class FireUI {

  constructor(scene, fireSystem) {
    this.scene = scene;
    this.fireSystem = fireSystem;

    this.button = createActionButton(scene, {
      iconKey: "icon_bonfire",
      tooltip: "Acender fogueira",
      onClick: () => this.fireSystem.start()
    });
    this.timerText = scene.add.text(0, 0, "", {
      fontSize: "18px",
      color: "#fff"
    });

    EventBus.on("inventoryChanged", () => this.updateState());
    EventBus.on("actionStarted", () => this.updateState());
    EventBus.on("actionFinished", () => this.updateState());
    EventBus.on("woodStarted", () => this.updateState());
    EventBus.on("woodFinished", () => this.updateState());

    scene.events.on("update", () => this.updateTimer());

    this.updateState();
  }

  setPosition(x, y) {
    this.button.setPosition(x, y);
    this.timerText
      .setPosition(x, y + ACTION_BUTTON_SIZE / 2 + 6)
      .setOrigin(0.5, 0);
  }

  updateState() {
    setActionButtonActive(this.button, !!GameState.fire.endTime);

    if (GameState.action.busy) {
      setActionButtonEnabled(this.button, false);
      return;
    }

    if (GameState.inventory.wood < 4) {
      setActionButtonEnabled(this.button, false);
      return;
    }

    setActionButtonEnabled(this.button, true);
  }

  updateTimer() {
    if (!GameState.fire.endTime) {
      this.timerText.setText("");
      return;
    }

    const remaining = GameState.fire.endTime - Date.now();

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

import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";
import { ActionLogConfig, getActionMessage } from "../core/ActionLogConfig.js";

export class ActionLogUI {

  constructor(scene) {
    this.scene = scene;
    this.lines = [];
    this.baseX = 0;
    this.baseY = 0;
    this.timeX = 0;
    this.timeY = 0;
    this.hasCustomTimePosition = false;

    this.text = scene.add.text(0, 0, "", {
      fontSize: "20px",
      color: "#fff",
      align: "right",
      fixedWidth: 600,
      wordWrap: { width: 580, useAdvancedWrap: true },
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: { x: 10, y: 10 }
    }).setOrigin(1, 0);

    this.timeText = scene.add.text(0, 0, "", {
      fontSize: "22px",
      color: "#fff",
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: { x: 10, y: 8 }
    }).setOrigin(1, 0);

    EventBus.on("woodStarted", () => this.add("woodStarted"));
    EventBus.on("fireStarted", () => this.add("fireStarted"));
    EventBus.on("coldDamage", (data) => this.add("coldDamage", data));
    EventBus.on("woodThornCut", (data) => this.add("woodThornCut", data));
    EventBus.on("foodThornCut", (data) => this.add("foodThornCut", data));
    EventBus.on("actionStumble", (data) => this.add("actionStumble", data));
    EventBus.on("hungerLow", () => this.add("hungerLow"));
    EventBus.on("thirstLow", () => this.add("thirstLow"));
    EventBus.on("woodFinished", (data) => this.add("woodFinished", data));
    EventBus.on("woodNothingFound", () => this.add("woodNothingFound"));
    EventBus.on("foodSearchStarted", () => this.add("foodSearchStarted"));
    EventBus.on("foodSearchFinished", (data) => this.add("foodSearchFinished", data));
    EventBus.on("waterSearchStarted", () => this.add("waterSearchStarted"));
    EventBus.on("waterSearchFinished", (data) => this.add("waterSearchFinished", data));
    EventBus.on("waterNothingFound", () => this.add("waterNothingFound"));
    EventBus.on("areaSearchStarted", () => this.add("areaSearchStarted"));
    EventBus.on("areaSearchFoundHerb", (data) => this.add("areaSearchFoundHerb", data));
    EventBus.on("areaSearchFoundCloth", (data) => this.add("areaSearchFoundCloth", data));
    EventBus.on("areaSearchFoundCan", (data) => this.add("areaSearchFoundCan", data));
    EventBus.on("areaSearchNothing", () => this.add("areaSearchNothing"));
    EventBus.on("foodConsumed", () => this.add("foodConsumed"));
    EventBus.on("waterDrank", () => this.add("waterDrank"));
    EventBus.on("combineSuccess", () => this.add("combineSuccess"));
    EventBus.on("combineInvalid", () => this.add("combineInvalid"));
    EventBus.on("bandageUsed", (data) => this.add("bandageUsed", data));
    EventBus.on("timeChanged", (data) => this.updateTime(data));

    this.updateTime({
      day: GameState.time.day,
      hour: GameState.time.hour,
      minute: GameState.time.minute
    });
  }

  setPosition(x, y) {
    this.baseX = x;
    this.baseY = y;
    this.layout();
  }

  setTimePosition(x, y) {
    this.timeX = x;
    this.timeY = y;
    this.hasCustomTimePosition = true;
    this.layout();
  }

  add(messageKey, data) {
    const message = getActionMessage(messageKey, data);

    this.lines.unshift(`• ${message}`);
    this.lines = this.lines.slice(0, ActionLogConfig.maxLines);

    this.text.setText(this.lines.join("\n"));
    this.layout();
  }

  updateTime(data) {
    const day = data?.day ?? 1;
    const hour = data?.hour ?? 0;
    const minute = data?.minute ?? 0;
    const hourText = String(hour).padStart(2, "0");
    const minuteText = String(minute).padStart(2, "0");
    this.timeText.setText(`dia ${day} - ${hourText}:${minuteText}`);
    this.layout();
  }

  layout() {
    this.text.setPosition(this.baseX, this.baseY);

    if (this.hasCustomTimePosition) {
      this.timeText.setPosition(this.timeX, this.timeY);
      return;
    }

    this.timeText.setPosition(this.baseX, this.baseY + this.text.height + 8);
  }
}

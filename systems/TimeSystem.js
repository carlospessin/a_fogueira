import { GameState } from "../core/GameState.js";
import { GameConfig } from "../core/GameConfig.js";
import { EventBus } from "../core/EventBus.js";

export class TimeSystem {

  constructor(scene) {
    this.scene = scene;
    this.startTimestamp = Date.now();
    this.dayDurationMs = GameConfig.time.dayDurationMs;
    this.hourDurationMs = this.dayDurationMs / 24;
    this.minuteDurationMs = this.hourDurationMs / 60;

    this.updateTime();

    this.scene.time.addEvent({
      delay: GameConfig.time.updateIntervalMs,
      loop: true,
      callback: () => this.updateTime()
    });
  }

  updateTime() {
    if (GameState.status.dead) return;

    const elapsedMs = Date.now() - this.startTimestamp;
    const totalMinutes = Math.floor(elapsedMs / this.minuteDurationMs);
    const totalHours = Math.floor(elapsedMs / this.hourDurationMs);
    const survivedDays = Math.floor(totalHours / 24);
    const survivedHours = totalHours % 24;
    const minute = Math.floor((totalMinutes % 60) / 10) * 10;

    GameState.time.elapsedMs = elapsedMs;
    GameState.time.day = survivedDays;
    GameState.time.hour = survivedHours;
    GameState.time.minute = minute;
    GameState.time.survivedDays = survivedDays;
    GameState.time.survivedHours = survivedHours;

    EventBus.emit("timeChanged", {
      day: GameState.time.day,
      hour: GameState.time.hour,
      minute: GameState.time.minute
    });
  }
}

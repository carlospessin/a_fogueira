import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";

export class StatusUI {

  constructor(scene) {
    this.scene = scene;
    this.text = scene.add.text(0, 0, "", {
      fontSize: "24px",
      color: "#fff",
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: { x: 10, y: 10 }
    });

    EventBus.on("healthChanged", () => this.update());
    EventBus.on("hungerChanged", () => this.update());
    EventBus.on("thirstChanged", () => this.update());

    this.update();
  }

  setPosition(x, y) {
    this.text.setPosition(x, y);
  }

  update() {
    this.text.setText(
      `Vida: ${GameState.status.health}\n` +
      `Fome: ${GameState.status.hunger}\n` +
      `Sede: ${GameState.status.thirst}`
    );
  }
}

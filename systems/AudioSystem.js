import { EventBus } from "../core/EventBus.js";
import { AudioConfig } from "../core/AudioConfig.js";

export class AudioSystem {

  constructor(scene) {
    this.scene = scene;

    this.forest = scene.sound.add("forest", {
      volume: AudioConfig.forest.volume,
      loop: AudioConfig.forest.loop
    });

    this.bonfire = scene.sound.add("bonfire", {
      volume: AudioConfig.bonfire.volume,
      loop: AudioConfig.bonfire.loop
    });

    this.rain = scene.sound.add("rain", {
      volume: AudioConfig.rain.volume,
      loop: AudioConfig.rain.loop
    });

    EventBus.on("fireStarted", () => this.onFireStarted());
    EventBus.on("rainStarted", () => this.onRainStarted());
    EventBus.on("rainStopped", () => this.onRainStopped());

    this.playForest();
  }

  playForest() {
    if (!this.forest.isPlaying) {
      this.forest.play();
      return;
    }

    if (this.forest.isPaused) {
      this.forest.resume();
    }
  }

  onFireStarted() {
    if (!this.bonfire.isPlaying) {
      this.bonfire.play();
    }
  }

  onRainStarted() {
    if (this.forest.isPlaying) {
      this.forest.pause();
    }

    if (!this.rain.isPlaying) {
      this.rain.play();
      return;
    }

    if (this.rain.isPaused) {
      this.rain.resume();
    }
  }

  onRainStopped() {
    if (this.rain.isPlaying || this.rain.isPaused) {
      this.rain.stop();
    }

    this.playForest();
  }
}

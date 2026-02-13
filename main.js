import { MainScene } from "./scenes/MainScene.js";
import { StartScene } from "./scenes/StartScene.js";
import { LoadingScene } from "./scenes/LoadingScene.js";

new Phaser.Game({

  type: Phaser.AUTO,

  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  scene: [StartScene, LoadingScene, MainScene]

});

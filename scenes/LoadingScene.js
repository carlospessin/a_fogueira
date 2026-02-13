export class LoadingScene extends Phaser.Scene {

  constructor() {
    super("LoadingScene");
  }

  preload() {
    const width = this.scale.width;
    const height = this.scale.height;

    this.background = this.add.image(0, 0, "fire_off").setOrigin(0, 0);
    this.background.setDisplaySize(width, height);

    this.loadingText = this.add.text(
      width / 2,
      height / 2,
      "Carregando... 0%",
      {
        fontSize: "36px",
        color: "#ffffff",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: { x: 16, y: 10 }
      }
    ).setOrigin(0.5);

    this.load.on("progress", (value) => {
      const pct = Math.round(value * 100);
      this.loadingText.setText(`Carregando... ${pct}%`);
    });

    this.load.image("fire_off", "assets/fire_off.png");
    this.load.image("fire_low", "assets/fire_low.png");
    this.load.image("fire_medium", "assets/fire_medium.png");
    this.load.image("fire_high", "assets/fire_high.png");
    this.load.image("rainy", "assets/rainy.png");
    this.load.image("icon_bonfire", "assets/icons/bonfire.svg");
    this.load.image("icon_wood", "assets/icons/wood.svg");
    this.load.image("icon_food", "assets/icons/food.svg");
    this.load.image("icon_water", "assets/icons/water.svg");
    this.load.image("icon_explore", "assets/icons/explore.svg");
    this.load.audio("forest", "assets/audio/forest.mp3");
    this.load.audio("bonfire", "assets/audio/bonfire.mp3");
    this.load.audio("rain", "assets/audio/rain.mp3");

    this.load.once("complete", () => {
      this.scene.start("MainScene");
    });
  }
}

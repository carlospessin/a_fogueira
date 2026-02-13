export class StartScene extends Phaser.Scene {

  constructor() {
    super("StartScene");
  }

  preload() {
    this.load.image("fire_off", "assets/fire_off.png");
  }

  create() {
    this.background = this.add.image(0, 0, "fire_off").setOrigin(0, 0);

    this.titleText = this.add.text(0, 0, "A FOGUEIRA", {
      fontSize: "72px",
      color: "#ffffff",
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.creditPrefix = this.add.text(0, 0, "desenvolvido por ", {
      fontSize: "26px",
      color: "#ffffff"
    }).setOrigin(0, 0.5);

    this.creditName = this.add.text(0, 0, "carlos pessin", {
      fontSize: "26px",
      color: "#66ccff"
    })
      .setOrigin(0, 0.5)
      .setInteractive({ useHandCursor: true });

    this.creditSuffix = this.add.text(0, 0, ".", {
      fontSize: "26px",
      color: "#ffffff"
    }).setOrigin(0, 0.5);

    this.creditName.on("pointerdown", () => {
      window.open("https://github.com/carlospessin", "_blank");
    });

    this.startButton = this.add.text(0, 0, "Iniciar", {
      fontSize: "36px",
      backgroundColor: "#222",
      color: "#fff",
      padding: { x: 24, y: 12 }
    })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    this.startButton.on("pointerdown", () => {
      this.scene.start("LoadingScene");
    });

    this.scale.on("resize", this.resize, this);
    this.resize({ width: this.scale.width, height: this.scale.height });
  }

  resize(gameSize) {
    const width = gameSize.width;
    const height = gameSize.height;

    this.background.setDisplaySize(width, height);

    this.titleText.setPosition(width / 2, height / 2 - 120);

    const creditY = height / 2 - 30;
    const creditWidth =
      this.creditPrefix.width +
      this.creditName.width +
      this.creditSuffix.width;
    const creditStartX = width / 2 - creditWidth / 2;

    this.creditPrefix.setPosition(creditStartX, creditY);
    this.creditName.setPosition(
      creditStartX + this.creditPrefix.width,
      creditY
    );
    this.creditSuffix.setPosition(
      creditStartX + this.creditPrefix.width + this.creditName.width,
      creditY
    );

    this.startButton.setPosition(width / 2, height / 2 + 80);
  }
}

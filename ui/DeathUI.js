import { EventBus } from "../core/EventBus.js";
import { GameState } from "../core/GameState.js";

export class DeathUI {

    constructor(scene) {

        this.scene = scene;

        const width = scene.scale.width;
        const height = scene.scale.height;

        this.container = scene.add.container(0, 0);

        this.bg = scene.add.rectangle(
            width / 2,
            height / 2,
            width,
            height,
            0x000000,
            0.7
        );

        this.text = scene.add.text(
            width / 2,
            height / 2 - 80,
            "Voce morreu",
            {
                fontSize: "48px",
                color: "#ff4444"
            }
        ).setOrigin(0.5);

        this.survivalText = scene.add.text(
            width / 2,
            height / 2 - 20,
            "",
            {
                fontSize: "24px",
                color: "#fff"
            }
        ).setOrigin(0.5);

        this.button = scene.add.text(
            width / 2,
            height / 2 + 60,
            "Reiniciar",
            {
                fontSize: "32px",
                backgroundColor: "#222",
                color: "#fff",
                padding: { x: 20, y: 10 }
            }
        )
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true });

        this.button.on("pointerdown", () => {
            window.location.reload();

        });


        this.container.add([
            this.bg,
            this.text,
            this.survivalText,
            this.button
        ]);

        this.container.setVisible(false);

        EventBus.on("playerDied", () => this.show());

    }

    show() {
        const days = GameState.time.survivedDays ?? 0;
        const hours = GameState.time.survivedHours ?? 0;

        this.text.setText("Voce morreu");
        this.survivalText.setText(
            `sobreviveu por ${days} dia(s) e ${hours} hora(s)`
        );

        this.container.setVisible(true);

    }

}

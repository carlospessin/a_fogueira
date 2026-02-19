import { FireSystem } from "../systems/FireSystem.js";
import { WoodSystem } from "../systems/WoodSystem.js";

import { FireUI } from "../ui/FireUI.js";
import { WoodUI } from "../ui/WoodUI.js";
import { InventoryUI } from "../ui/InventoryUI.js";
import { ActionLogUI } from "../ui/ActionLogUI.js";

import { GameConfig } from "../core/GameConfig.js";

import { HealthSystem } from "../systems/HealthSystem.js";
import { HungerSystem } from "../systems/HungerSystem.js";
import { LifeRegenSystem } from "../systems/LifeRegenSystem.js";
import { TimeSystem } from "../systems/TimeSystem.js";
import { StatusUI } from "../ui/StatusUI.js";

import { FoodSystem } from "../systems/FoodSystem.js";
import { FoodUI } from "../ui/FoodUI.js";
import { WaterSystem } from "../systems/WaterSystem.js";
import { WaterUI } from "../ui/WaterUI.js";
import { AreaSearchSystem } from "../systems/AreaSearchSystem.js";
import { AreaSearchUI } from "../ui/AreaSearchUI.js";
import { ACTION_BUTTON_BOTTOM, ACTION_BUTTON_GAP, ACTION_BUTTON_SIZE } from "../ui/ActionButtonUI.js";

import { ColdSystem } from "../systems/ColdSystem.js";
import { ThirstSystem } from "../systems/ThirstSystem.js";
import { RainSystem } from "../systems/RainSystem.js";
import { AudioSystem } from "../systems/AudioSystem.js";
import { DeathUI } from "../ui/DeathUI.js";
import { EventBus } from "../core/EventBus.js";
import { resetGameState } from "../core/GameState.js";



export class MainScene extends Phaser.Scene {

    constructor() {
        super("MainScene");
    }

    create() {
        resetGameState();
        EventBus.clear();

        // criar background primeiro
        this.background = this.add.image(0, 0, "fire_off")
            .setOrigin(0, 0);

        // criar systems
        this.healthSystem = new HealthSystem(this);
        this.timeSystem = new TimeSystem(this);
        this.hungerSystem = new HungerSystem(this, this.healthSystem);
        this.thirstSystem = new ThirstSystem(this, this.healthSystem);
        this.lifeRegenSystem = new LifeRegenSystem(this, this.healthSystem);
        this.coldSystem = new ColdSystem(this, this.healthSystem);
        this.rainSystem = new RainSystem(this);
        this.fireSystem = new FireSystem(this, this.background);
        this.woodSystem = new WoodSystem(this, this.healthSystem);
        this.foodSystem = new FoodSystem(this, this.healthSystem);
        this.waterSystem = new WaterSystem(this, this.healthSystem);
        this.areaSearchSystem = new AreaSearchSystem(this);
        this.audioSystem = new AudioSystem(this);

        // criar UI
        this.statusUI = new StatusUI(this);

        const statusUIConfig = GameConfig.ui.status;

        this.statusUI.setPosition(
            statusUIConfig.leftOffset,
            statusUIConfig.topOffset
        );


        this.fireUI = new FireUI(this, this.fireSystem);
        this.woodUI = new WoodUI(this, this.woodSystem);
        this.foodUI = new FoodUI(this, this.foodSystem);
        this.waterUI = new WaterUI(this, this.waterSystem);
        this.areaSearchUI = new AreaSearchUI(this, this.areaSearchSystem);
        this.inventoryUI = new InventoryUI(
            this,
            this.foodSystem,
            this.waterSystem,
            this.healthSystem
        );
        this.actionLogUI = new ActionLogUI(this);
        this.deathUI = new DeathUI(this);


        // resize config
        this.scale.on("resize", this.resize, this);

        this.resize({
            width: this.scale.width,
            height: this.scale.height
        });
    }

    resize(gameSize) {

        const width = gameSize.width;
        const height = gameSize.height;

        this.background.setDisplaySize(width, height);

        const inv = GameConfig.ui.inventory;
        const totalButtons = 5;
        const totalWidth =
            totalButtons * ACTION_BUTTON_SIZE + (totalButtons - 1) * ACTION_BUTTON_GAP;
        const startX = (width - totalWidth) / 2 + ACTION_BUTTON_SIZE / 2;
        const y = height - ACTION_BUTTON_BOTTOM - ACTION_BUTTON_SIZE / 2;

        this.fireUI.setPosition(startX + (ACTION_BUTTON_SIZE + ACTION_BUTTON_GAP) * 0, y);
        this.woodUI.setPosition(startX + (ACTION_BUTTON_SIZE + ACTION_BUTTON_GAP) * 1, y);
        this.areaSearchUI.setPosition(startX + (ACTION_BUTTON_SIZE + ACTION_BUTTON_GAP) * 2, y);
        this.foodUI.setPosition(startX + (ACTION_BUTTON_SIZE + ACTION_BUTTON_GAP) * 3, y);
        this.waterUI.setPosition(startX + (ACTION_BUTTON_SIZE + ACTION_BUTTON_GAP) * 4, y);

        this.inventoryUI.setPosition(
            24,
            24
        );

        this.statusUI.setPosition(
            width - 220,
            height - 130
        );

        const logRight = width - 24;
        const timeTop = 24;
        const logTop = timeTop + this.actionLogUI.timeText.height + 8;

        this.actionLogUI.setTimePosition(
            logRight,
            timeTop
        );

        this.actionLogUI.setPosition(
            logRight,
            logTop
        );

    }
}

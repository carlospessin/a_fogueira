import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";

export class InventoryUI {

  constructor(scene, foodSystem, waterSystem, healthSystem) {

    this.scene = scene;
    this.foodSystem = foodSystem;
    this.waterSystem = waterSystem;
    this.healthSystem = healthSystem;

    this.lineHeight = 34;
    this.currentLineCount = 0;
    this.baseX = 0;
    this.baseY = 0;
    this.lineIndexByKey = {};

    this.text = scene.add.text(0, 0, "", {
      fontSize: "26px",
      backgroundColor: "rgba(0,0,0,0.5)",
      padding: { x: 10, y: 5 }
    });

    this.useFoodButton =
      this.createUseButton(() => this.foodSystem.consume());

    this.useWaterButton =
      this.createUseButton(() => this.waterSystem.drink());

    this.useBandageButton =
      this.createUseButton(() => this.useBandage());

    this.combineButton =
      scene.add.text(0, 0, "Combinar item", {
        fontSize: "20px",
        backgroundColor: "rgba(0,0,0,0.5)",
        color: "#fff",
        padding: { x: 10, y: 8 }
      })
        .setInteractive({ useHandCursor: true })
        .on("pointerdown", () => this.openCombineModal());

    this.createCombineModal();

    EventBus.on("inventoryChanged", () => this.update());

    this.update();

  }

  createUseButton(onClick) {

    return this.scene.add.text(0, 0, "Usar", {
      fontSize: "18px",
      backgroundColor: "rgba(0,0,0,0.5)",
      color: "#fff",
      padding: { x: 8, y: 6 }
    })
      .setInteractive({ useHandCursor: true })
      .on("pointerdown", onClick);

  }

  // -------------------------
  // MODAL
  // -------------------------

  createCombineModal() {

    const cx = this.scene.scale.width / 2;
    const cy = this.scene.scale.height / 2;

    this.modalBg =
      this.scene.add.rectangle(
        cx,
        cy,
        this.scene.scale.width,
        this.scene.scale.height,
        0x000000,
        0.7
      )
        .setVisible(false)
        .setDepth(1000);

    this.modalPanel =
      this.scene.add.rectangle(
        cx,
        cy,
        420,
        320,
        0x111111,
        0.95
      )
        .setVisible(false)
        .setDepth(1001);

    this.modalTitle =
      this.scene.add.text(
        cx,
        cy - 130,
        "Combinar Itens",
        {
          fontSize: "28px",
          color: "#fff"
        }
      )
        .setOrigin(0.5)
        .setVisible(false)
        .setDepth(1002);

    const spacing = 120;

    this.selectItem1 =
      this.createSelect(
        cx - spacing,
        cy - 40,
        "Item 1",
        () => this.selectItem2?.getValue()
      );

    this.selectItem2 =
      this.createSelect(
        cx + spacing,
        cy - 40,
        "Item 2",
        () => this.selectItem1?.getValue()
      );

    this.combineExecButton =
      this.scene.add.text(
        cx,
        cy + 70,
        "Combinar",
        {
          fontSize: "24px",
          backgroundColor: "#2563eb",
          color: "#fff",
          padding: { x: 15, y: 8 }
        }
      )
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .setVisible(false)
        .setDepth(1002)
        .on("pointerdown", () => this.combineSelected());

    this.closeButton =
      this.scene.add.text(
        cx,
        cy + 120,
        "Fechar",
        {
          fontSize: "20px",
          backgroundColor: "#333",
          color: "#fff",
          padding: { x: 10, y: 6 }
        }
      )
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .setVisible(false)
        .setDepth(1002)
        .on("pointerdown", () => this.closeCombineModal());

    this.modalElements = [
      this.modalBg,
      this.modalPanel,
      this.modalTitle,
      this.selectItem1.button,
      this.selectItem2.button,
      this.combineExecButton,
      this.closeButton
    ];

  }

  getAvailableItems(otherSelected) {

    const inv = GameState.inventory;

    const entries = [
      { key: "herb", qty: inv.herb },
      { key: "cloth", qty: inv.cloth },
      { key: "bandage", qty: inv.bandage },
      { key: "food", qty: inv.food },
      { key: "water", qty: inv.water },
      { key: "wood", qty: inv.wood }
    ];

    return entries
      .filter(item => {

        if (item.qty <= 0) return false;

        // se só tem 1 unidade e já foi selecionado no outro select, bloquear
        if (item.qty === 1 && item.key === otherSelected)
          return false;

        return true;

      })
      .map(item => item.key);

  }


  createSelect(x, y, placeholder, getOtherSelected) {

    const button =
      this.scene.add.text(
        x,
        y,
        placeholder,
        {
          fontSize: "22px",
          backgroundColor: "#222",
          color: "#fff",
          padding: { x: 12, y: 8 }
        }
      )
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })
        .setVisible(false)
        .setDepth(1002);

    let options = [];
    let selected = null;

    button.on("pointerdown", () => {

      options.forEach(opt => opt.destroy());
      options = [];

      const items = this.getAvailableItems(getOtherSelected?.());

      items.forEach((item, index) => {

        const opt =
          this.scene.add.text(
            x,
            y + 40 + index * 32,
            item,
            {
              fontSize: "20px",
              backgroundColor: "#333",
              color: "#fff",
              padding: { x: 10, y: 6 }
            }
          )
            .setOrigin(0.5)
            .setDepth(1003)
            .setInteractive({ useHandCursor: true });

        opt.on("pointerdown", () => {

          selected = item;

          button.setText(item);

          options.forEach(o => o.destroy());

        });

        options.push(opt);

      });

    });

    return {
      button,
      getValue: () => selected,
      clear: () => {
        selected = null;
        button.setText(placeholder);
      }
    };

  }


  getInventoryItems() {

    const inv = GameState.inventory;

    const items = [];

    if (inv.herb > 0) items.push("herb");
    if (inv.cloth > 0) items.push("cloth");
    if (inv.bandage > 0) items.push("bandage");
    if (inv.food > 0) items.push("food");
    if (inv.water > 0) items.push("water");
    if (inv.wood > 0) items.push("wood");

    return items;

  }




  openCombineModal() {

    this.modalElements.forEach(el => el.setVisible(true));

  }

  closeCombineModal() {

    this.modalElements.forEach(el => el.setVisible(false));

  }

  combineSelected() {

    const item1 = this.selectItem1.getValue();
    const item2 = this.selectItem2.getValue();

    if (!item1 || !item2) return;

    // exemplo de receita
    if (
      (item1 === "herb" && item2 === "cloth") ||
      (item1 === "cloth" && item2 === "herb")
    ) {

      GameState.inventory.herb--;
      GameState.inventory.cloth--;
      GameState.inventory.bandage++;

      EventBus.emit("inventoryChanged");

    }

  }


  // -------------------------
  // INVENTORY DISPLAY
  // -------------------------

  useBandage() {

    if (GameState.inventory.bandage <= 0) return;

    GameState.inventory.bandage--;

    this.healthSystem.heal(20);

    EventBus.emit("inventoryChanged");

  }

  setPosition(x, y) {

    this.baseX = x;
    this.baseY = y;

    this.layout();

  }

  layout() {

    this.text.setPosition(this.baseX, this.baseY);

    const rightPadding = 12;

    const buttonX =
      this.baseX + this.text.width + rightPadding;

    this.placeUseButton(
      this.useFoodButton,
      "food",
      buttonX
    );

    this.placeUseButton(
      this.useWaterButton,
      "water",
      buttonX
    );

    this.placeUseButton(
      this.useBandageButton,
      "bandage",
      buttonX
    );

    this.combineButton.setPosition(
      this.baseX,
      this.baseY + this.text.height + 8
    );

  }

  placeUseButton(button, key, x) {

    const lineIndex = this.lineIndexByKey[key];
    const qty = GameState.inventory[key] ?? 0;

    // não mostrar se não tiver item
    if (lineIndex === undefined || qty <= 0) {

      button.setVisible(false);

      return;

    }

    button.setVisible(true);

    button.setPosition(
      x,
      this.baseY + this.lineHeight * lineIndex
    );

  }


  update() {

    const lines = [];

    this.lineIndexByKey = {};

    const pushLine = (key, text) => {

      this.lineIndexByKey[key] = lines.length;

      lines.push(text);

    };

    pushLine(
      "wood",
      `Madeira: ${GameState.inventory.wood}`
    );

    pushLine(
      "food",
      `Comida: ${GameState.inventory.food}`
    );

    pushLine(
      "water",
      `Agua: ${GameState.inventory.water}`
    );

    if (GameState.inventory.herb > 0)
      pushLine(
        "herb",
        `Erva: ${GameState.inventory.herb}`
      );

    if (GameState.inventory.cloth > 0)
      pushLine(
        "cloth",
        `Pano: ${GameState.inventory.cloth}`
      );

    if (GameState.inventory.bandage > 0)
      pushLine(
        "bandage",
        `Curativo: ${GameState.inventory.bandage}`
      );

    this.text.setText(lines.join("\n"));

    this.layout();

  }

}

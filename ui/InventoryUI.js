import { GameState } from "../core/GameState.js";
import { EventBus } from "../core/EventBus.js";

export class InventoryUI {

  constructor(scene, foodSystem, waterSystem, healthSystem) {

    this.scene = scene;
    this.foodSystem = foodSystem;
    this.waterSystem = waterSystem;
    this.healthSystem = healthSystem;

    this.baseX = 0;
    this.baseY = 0;
    this.lineHeight = 38;
    this.nameColumnX = 0;
    this.qtyColumnX = 190;
    this.useColumnX = 260;

    this.preferredItemOrder = [
      "wood",
      "food",
      "water",
      "herb",
      "cloth",
      "can",
      "bandage"
    ];
    this.alwaysVisibleItems = new Set(["wood", "food", "water"]);

    this.useActionsByKey = {
      food: () => this.foodSystem.consume(),
      water: () => this.waterSystem.drink(),
      bandage: () => this.useBandage()
    };

    this.itemLabels = {
      wood: "Madeira",
      food: "Comida",
      water: "Agua",
      herb: "Erva",
      cloth: "Pano",
      can: "Latinha",
      bandage: "Curativo"
    };

    this.itemNameTextsByKey = {};
    this.itemQtyTextsByKey = {};
    this.useButtonsByKey = {};
    this.visibleRowKeys = [];

    this.getOrderedInventoryKeys().forEach(key => {
      this.ensureRow(key);
      this.ensureUseButton(key);
    });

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

  ensureUseButton(key) {

    if (this.useButtonsByKey[key]) return this.useButtonsByKey[key];

    const onClick = () => this.useActionsByKey[key]?.();
    const button = this.createUseButton(onClick);
    button.setVisible(false);

    this.useButtonsByKey[key] = button;
    return button;

  }

  ensureRow(key) {

    if (!this.itemNameTextsByKey[key]) {
      this.itemNameTextsByKey[key] = this.scene.add.text(0, 0, "", {
        fontSize: "26px",
        color: "#fff",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: { x: 8, y: 4 }
      }).setVisible(false);
    }

    if (!this.itemQtyTextsByKey[key]) {
      this.itemQtyTextsByKey[key] = this.scene.add.text(0, 0, "", {
        fontSize: "26px",
        color: "#fff",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: { x: 8, y: 4 }
      }).setVisible(false);
    }

  }

  getOrderedInventoryKeys() {

    const invKeys = Object.keys(GameState.inventory ?? {});
    const ordered = this.preferredItemOrder
      .filter(key => invKeys.includes(key));
    const extras = invKeys
      .filter(key => !ordered.includes(key));

    return [...ordered, ...extras];

  }

  getInventoryItems() {

    return this.getOrderedInventoryKeys()
      .filter(key => (GameState.inventory[key] ?? 0) > 0);

  }

  getVisibleInventoryKeys() {

    return this.getOrderedInventoryKeys()
      .filter(key => {
        const qty = GameState.inventory[key] ?? 0;
        return this.alwaysVisibleItems.has(key) || qty > 0;
      });

  }

  getItemLabel(key) {

    if (this.itemLabels[key]) return this.itemLabels[key];

    return key.charAt(0).toUpperCase() + key.slice(1);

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

    this.combineFeedbackText =
      this.scene.add.text(
        cx,
        cy + 30,
        "",
        {
          fontSize: "18px",
          color: "#ef4444"
        }
      )
        .setOrigin(0.5)
        .setVisible(false)
        .setDepth(1002);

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

  setCombineFeedback(message) {

    if (!message) {
      this.combineFeedbackText.setText("");
      this.combineFeedbackText.setVisible(false);
      return;
    }

    this.combineFeedbackText.setText(message);
    this.combineFeedbackText.setVisible(true);

  }

  getAvailableItems(otherSelected) {

    const entries = this.getInventoryItems()
      .map(key => ({ key, qty: GameState.inventory[key] ?? 0 }));

    return entries
      .filter(item => {

        if (item.qty <= 0) return false;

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
            this.getItemLabel(item),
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
          button.setText(this.getItemLabel(item));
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

  openCombineModal() {

    this.modalElements.forEach(el => el.setVisible(true));
    this.setCombineFeedback("");

  }

  closeCombineModal() {

    this.modalElements.forEach(el => el.setVisible(false));
    this.setCombineFeedback("");

  }

  combineSelected() {

    const item1 = this.selectItem1.getValue();
    const item2 = this.selectItem2.getValue();

    if (!item1 || !item2) return;

    if (
      (item1 === "herb" && item2 === "cloth") ||
      (item1 === "cloth" && item2 === "herb")
    ) {

      GameState.inventory.herb--;
      GameState.inventory.cloth--;
      GameState.inventory.bandage++;

      EventBus.emit("inventoryChanged");
      this.setCombineFeedback("");
      return;

    }

    this.setCombineFeedback("combinação inválida");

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

    const visibleKeys = this.getVisibleInventoryKeys();
    this.visibleRowKeys = visibleKeys;
    const visibleSet = new Set(visibleKeys);

    visibleKeys.forEach((key, index) => {
      this.ensureRow(key);
      this.ensureUseButton(key);

      const qty = GameState.inventory[key] ?? 0;
      const y = this.baseY + index * this.lineHeight;

      const nameText = this.itemNameTextsByKey[key];
      const qtyText = this.itemQtyTextsByKey[key];
      const useButton = this.useButtonsByKey[key];

      nameText
        .setText(this.getItemLabel(key))
        .setPosition(this.baseX + this.nameColumnX, y)
        .setVisible(true);

      qtyText
        .setText(String(qty))
        .setPosition(this.baseX + this.qtyColumnX, y)
        .setVisible(true);

      const canUse = typeof this.useActionsByKey[key] === "function";
      if (canUse && qty > 0) {
        useButton
          .setPosition(this.baseX + this.useColumnX, y)
          .setVisible(true);
      } else {
        useButton.setVisible(false);
      }
    });

    Object.keys(this.itemNameTextsByKey).forEach(key => {
      if (visibleSet.has(key)) return;
      this.itemNameTextsByKey[key].setVisible(false);
      this.itemQtyTextsByKey[key].setVisible(false);
      this.useButtonsByKey[key]?.setVisible(false);
    });

    this.combineButton.setPosition(
      this.baseX,
      this.baseY + visibleKeys.length * this.lineHeight + 8
    );

  }

  update() {

    this.layout();

  }

}

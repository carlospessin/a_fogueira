export const ACTION_BUTTON_SIZE = 72;
export const ACTION_BUTTON_GAP = 18;
export const ACTION_BUTTON_BOTTOM = 34;

export function createActionButton(scene, options) {
  const { iconKey, tooltip, onClick, iconScale = 0.6 } = options;

  const button = {
    enabled: true,
    active: false
  };

  button.bg = scene.add.rectangle(
    0,
    0,
    ACTION_BUTTON_SIZE,
    ACTION_BUTTON_SIZE,
    0x222222,
    0.5
  );
  button.bg.setStrokeStyle(1, 0x444444);
  button.bg.setInteractive({ useHandCursor: true });

  button.icon = scene.add.image(0, 0, iconKey);
  const iconSize = ACTION_BUTTON_SIZE * iconScale;
  button.icon.setDisplaySize(iconSize, iconSize);

  button.tooltip = scene.add.text(0, 0, tooltip, {
    fontSize: "16px",
    backgroundColor: "rgba(0,0,0,0.8)",
    color: "#fff",
    padding: { x: 8, y: 6 }
  }).setOrigin(0.5, 1);

  button.tooltip.setVisible(false);
  button.tooltip.setDepth(1000);

  button.setPosition = (x, y) => {
    button.bg.setPosition(x, y);
    button.icon.setPosition(x, y);
  };

  button.bg.on("pointerover", (pointer) => {
    button.tooltip.setVisible(true);
    button.tooltip.setPosition(pointer.x, pointer.y - 12);
  });

  button.bg.on("pointermove", (pointer) => {
    if (!button.tooltip.visible) return;
    button.tooltip.setPosition(pointer.x, pointer.y - 12);
  });

  button.bg.on("pointerout", () => {
    button.tooltip.setVisible(false);
  });

  button.bg.on("pointerdown", () => {
    if (!button.enabled) return;
    onClick();
  });

  return button;
}

export function setActionButtonEnabled(button, enabled) {
  button.enabled = enabled;

  applyActionButtonStyle(button);
}

export function setActionButtonActive(button, active) {
  button.active = active;
  applyActionButtonStyle(button);
}

function applyActionButtonStyle(button) {
  if (button.active) {
    button.bg.setFillStyle(0xff8c00, 0.5);
    button.icon.setAlpha(1);
    button.bg.setInteractive({ useHandCursor: false });
    return;
  }

  if (!button.enabled) {
    button.bg.setFillStyle(0x444444, 0.5);
    button.icon.setAlpha(0.45);
    button.bg.setInteractive({ useHandCursor: false });
    return;
  }

  button.bg.setFillStyle(0x222222, 0.5);
  button.icon.setAlpha(1);
  button.bg.setInteractive({ useHandCursor: true });
}

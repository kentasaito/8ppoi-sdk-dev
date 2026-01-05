/**
 * Pad クラス
 *
 * Padクラスはゲームパッドの入力状態を提供します。
 * 物理的なゲームパッドの代わりにキーボードを仮想的なゲームパッドとして使用します。
 * 定義されているボタンについてはPadButtonsクラスを参照してください。
 */
export class Pad {
  #buttonKeys;

  /**
   * このフレームで各ボタンが押されたか否か
   * @type {Object}
   */
  justPressed;

  /**
   * 各ボタンが押されているか否か
   * @type {Object}
   */
  isPressed;

  /**
   * このフレームで各ボタンが離された否か
   * @type {Object}
   */
  justReleased;

  constructor(buttons) {
    this.flipped = Object.fromEntries(
      Object.entries(buttons).map(([k, v]) => [v, k]),
    );
    this.buttonValues = Object.values(buttons);

    this.#buttonKeys = Object.keys(buttons);

    this.justPressed = Object.fromEntries(
      this.#buttonKeys.map((buttonKey) => [buttonKey, false]),
    );
    this.isPressed = Object.fromEntries(
      this.#buttonKeys.map((buttonKey) => [buttonKey, false]),
    );
    this.justReleased = Object.fromEntries(
      this.#buttonKeys.map((buttonKey) => [buttonKey, false]),
    );
  }

  onFrame() {
    this.#buttonKeys.forEach((buttonKey) => {
      this.justPressed[buttonKey] = false;
      this.justReleased[buttonKey] = false;
    });
  }

  onButtonPress(e) {
    if (e.repeat) return;
    if (this.buttonValues.includes(e.key)) {
      const key = this.flipped[e.key];
      this.justPressed[key] = true;
      this.isPressed[key] = true;
    }
  }

  onButtonRelease(e) {
    if (this.buttonValues.includes(e.key)) {
      const key = this.flipped[e.key];
      this.isPressed[key] = false;
      this.justReleased[key] = true;
    }
  }
}

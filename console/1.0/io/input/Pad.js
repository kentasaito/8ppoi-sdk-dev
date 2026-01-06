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

  constructor(buttonKeys) {
    this.#buttonKeys = buttonKeys;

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

  /**
   * @private
   */
  onFrame() {
    this.#buttonKeys.forEach((buttonKey) => {
      this.justPressed[buttonKey] = false;
      this.justReleased[buttonKey] = false;
    });
  }

  /**
   * @private
   */
  onButtonPress(buttonKey) {
    this.justPressed[buttonKey] = true;
    this.isPressed[buttonKey] = true;
  }

  /**
   * @private
   */
  onButtonRelease(buttonKey) {
    this.isPressed[buttonKey] = false;
    this.justReleased[buttonKey] = true;
  }
}

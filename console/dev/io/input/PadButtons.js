/**
 * PadButtons
 *
 * PadButtonsクラスはゲームパッドのボタン設定を提供します。
 */
export class PadButtons {
  /**
   * メタボタン0
   * @type {string[]}
   * @default ["v", "h"]
   */
  m0 = ["v", "h"];

  /**
   * メタボタン1
   * @type {string[]}
   * @default ["c", "g"]
   */
  m1 = ["c", "g"];

  /**
   * ボタン0
   * @type {string[]}
   * @default ["x", "f"]
   */
  b0 = ["x", "f"];

  /**
   * ボタン1
   * @type {string[]}
   * @default ["z", "d"]
   */
  b1 = ["z", "d"];

  /**
   * 左ボタン
   * @type {string[]}
   * @default ["ArrowLeft", "j"]
   */
  left = ["ArrowLeft", "j"];

  /**
   * 右ボタン
   * @type {string[]}
   * @default ["ArrowRight", "l"]
   */
  right = ["ArrowRight", "l"];

  /**
   * 上ボタン
   * @type {string[]}
   * @default ["ArrowTop", "i"]
   */
  top = ["ArrowTop", "i"];

  /**
   * 下ボタン
   * @type {string[]}
   * @default ["ArrowDown", "k"]
   */
  down = ["ArrowDown", "k"];
}

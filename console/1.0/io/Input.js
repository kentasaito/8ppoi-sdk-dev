import { Pad } from "./input/Pad.js";

/**
 * Input クラス
 *
 * Inputクラスはカートリッジにゲームパッドの入力状態を提供します。
 * ゲームパッドはconfig.jsで任意の個数定義できます。
 */
export class Input {
  /**
   * パッド
   *
   * ゲームパッドの配列です。
   * @type {Pad[]}
   */
  pads;

  constructor(numPads, padButtons) {
    this.pads = Array(numPads).fill().map((_) => new Pad(padButtons));
  }

  /**
   * @private
   */
  onFrame() {
    this.pads.forEach((pad) => pad.onFrame());
  }
}

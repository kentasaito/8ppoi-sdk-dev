import { PadButtons } from "./input/PadButtons.js";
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

  constructor() {
    const padButtons = new PadButtons();
    this.pads = Object.entries(padButtons).reduce((acc, [key, arr]) => {
      arr.forEach((v, i) => {
        acc[i] ??= {};
        acc[i][key] = v;
      });
      return acc;
    }, []).map((buttons) => new Pad(buttons));
  }

  onFrame() {
    this.pads.forEach((pad) => pad.onFrame());
  }
}

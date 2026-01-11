import { Video } from "../Video.js";
import { Graphic } from "./Graphic.js";

/**
 * Sprite クラス
 *
 * Spriteクラスは生成されたスプライトの管理を提供します。
 * Graphicクラスを継承します。
 */
export class Sprite extends Graphic {
  /**
   * パターン
   * @type {number[][]}
   */
  _pattern;

  get pattern() {
    return this._pattern;
  }

  set pattern(value) {
    this._pattern = value;
    this._pattern.forEach((row, y) => {
      row.forEach((i, x) => {
        if (i) {
          const element = document.createElementNS(this.ns, "rect");
          element.setAttribute("x", x);
          element.setAttribute("y", y);
          element.setAttribute("width", 1);
          element.setAttribute("height", 1);
          element.setAttribute("fill", Video.colors[i]);
          this.g.append(element);
        }
      });
    });
  }

  constructor(parent, x, y, pattern) {
    super(parent, x, y);

    this.pattern = pattern;
  }
}

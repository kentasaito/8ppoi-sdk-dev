/**
 * Graphic クラス
 *
 * Graphicクラスは生成されたグラフィックの管理を提供します。
 * TextクラスとSpriteクラスはGraphicクラスを継承します。
 */
export class Graphic {
  /**
   * x座標
   * @type {number}
   */
  _x;

  /**
   * y座標
   * @type {number}
   */
  _y;

  /**
   * 色
   *
   * 0: 透明
   * 1: 赤
   * 2: 黄色
   * 3: 緑
   * 4: 水色
   * 5: 青
   * 6: 紫
   * 7: 白
   * @type {string[]}
   */
  colors;

  get x() {
    return this._x;
  }

  set x(value) {
    this._x = value;
    this.g.setAttribute(
      "transform",
      `translate(${this._x ?? 0},${this._y ?? 0})`,
    );
  }

  get y() {
    return this._y;
  }

  set y(value) {
    this._y = value;
    this.g.setAttribute(
      "transform",
      `translate(${this._x ?? 0},${this._y ?? 0})`,
    );
  }

  ns = "http://www.w3.org/2000/svg";

  constructor(parent, x, y) {
    const saturation = "50%";
    this.colors = [
      `hsla(0, 0%, 0%, 0%)`,
      `hsla(0, ${saturation}, 50%, 100%)`,
      `hsla(60, ${saturation}, 50%, 100%)`,
      `hsla(120, ${saturation}, 50%, 100%)`,
      `hsla(180, ${saturation}, 50%, 100%)`,
      `hsla(240, ${saturation}, 50%, 100%)`,
      `hsla(300, ${saturation}, 50%, 100%)`,
      `hsla(0, 0%, 50%, 100%)`,
    ];
    this.g = document.createElementNS(
      this.ns,
      "g",
    );
    this.x = x;
    this.y = y;
    parent.append(this.g);
  }

  /**
   * エレメントの削除
   * @returns {void}
   */
  remove() {
    this.g.remove();
  }
}

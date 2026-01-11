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

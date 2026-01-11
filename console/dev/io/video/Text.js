import { Video } from "../Video.js";
import { Graphic } from "./Graphic.js";

/**
 * Text クラス
 *
 * Textクラスは生成されたテキストの管理を提供します。
 * Graphicクラスを継承します。
 */
export class Text extends Graphic {
  /**
   * テキスト
   * @type {string}
   */
  _text;

  get text() {
    return this._text;
  }

  set text(value) {
    this._text = value;
    this.element.innerHTML = this._text;
  }

  constructor(parent, x, y, text, colorId) {
    super(parent, x, y);

    this.element = document.createElementNS(this.ns, "text");
    this.element.setAttribute("dominant-baseline", "text-before-edge");
    this.element.style.fontFamily = "WebFont";
    this.element.style.fontSize = "8px";
    this.element.setAttribute("fill", Video.colors[colorId]);
    this.g.append(this.element);

    this.text = text;
  }
}

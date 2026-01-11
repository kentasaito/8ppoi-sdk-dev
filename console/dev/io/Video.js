import { Text } from "./video/Text.js";
import { Sprite } from "./video/Sprite.js";

/**
 * Video クラス
 *
 * Videoクラスはカートリッジにグラフィックの管理を提供します。
 * 各メソッドでは追加するグラフィックの位置をxとyで指定します。
 */
export class Video {
  #svgVideo;
  #rectBackdrop;
  #aspectRatio;

  #onResize() {
    const clientRect = this.#svgVideo.getBoundingClientRect();
    const w = clientRect.width;
    const h = clientRect.height;
    const cw = Math.max(0, (h - w / this.#aspectRatio) / 2);
    const ch = Math.max(0, (w - h * this.#aspectRatio) / 2);
    this.#svgVideo.setAttribute(
      "clip-path",
      `inset(${cw}px ${ch}px)`,
    );
  }

  /**
   * 色
   *
   * 0: 透明
   * 1: 赤
   * 2: 緑
   * 3: 黄色
   * 4: 青
   * 5: マゼンダ
   * 6: シアン
   * 7: 暗い白
   * 8: 明るい黒
   * 9: 明るい赤
   * 10: 明るい緑
   * 11: 明るい黄色
   * 12: 明るい青
   * 13: 明るいマゼンダ
   * 14: 明るいシアン
   * 15: 白
   * 16: 黒
   * 17: 灰色
   * @type {string[]}
   */
  static colors = [
    { h: 0, s: 0, l: 0 },
    { h: 0, s: 100, l: 50 },
    { h: 120, s: 100, l: 50 },
    { h: 60, s: 100, l: 50 },
    { h: 240, s: 100, l: 50 },
    { h: 300, s: 100, l: 50 },
    { h: 180, s: 100, l: 50 },
    { h: 0, s: 0, l: 75 },
    { h: 0, s: 0, l: 25 },
    { h: 0, s: 100, l: 75 },
    { h: 120, s: 100, l: 75 },
    { h: 60, s: 100, l: 75 },
    { h: 240, s: 100, l: 75 },
    { h: 300, s: 100, l: 75 },
    { h: 180, s: 100, l: 75 },
    { h: 0, s: 0, l: 100 },
    { h: 0, s: 0, l: 0 },
    { h: 0, s: 0, l: 50 },
  ];

  _setSaturation(saturation) {
    this.constructor.colors.forEach((color, colorId) => {
      document.documentElement.style.setProperty(`--color-${colorId}`, `hsl(${color.h}, ${color.s * saturation}%, ${color.l}%)`);
    });
  }

  constructor(svgVideo, rectBackdrop) {
    this._setSaturation(0.5);
    this.#svgVideo = svgVideo;
    this.#svgVideo.style.overflow = "hidden";

    this.#rectBackdrop = rectBackdrop;
    this.setBackdropColorId(16);

    const rect = this.#svgVideo.getBoundingClientRect();
    this.#aspectRatio = rect.width / rect.height;

    this.#onResize();

    globalThis.addEventListener("resize", () => {
      this.#onResize();
    });
  }

  /**
   * @private
   */
  fullscreen() {
    this.#svgVideo.requestFullscreen();
  }

  /**
   * 背景色の指定
   * @param {number} colorId 色ID
   */
  setBackdropColorId(colorId) {
    this.#rectBackdrop.setAttribute("fill", `var(--color-${colorId})`);
  }

  /**
   * ビューボックスの指定
   * @param {number} minX x座標の最小値
   * @param {number} minY y座標の最小値
   * @param {number} width 幅
   * @param {number} height 高さ
   * @returns {Text}
   */
  setViewBox(minX, minY, width, height) {
    this.#svgVideo.setAttribute(
      "viewBox",
      `${minX} ${minY} ${width} ${height}`,
    );
    this.#aspectRatio = width / height;
    this.#onResize();
  }

  /**
   * テキストの追加
   * @param {number} x x座標
   * @param {number} y y座標
   * @param {string} text テキスト - 表示する文字列です。
   * @param {number} colorId 色ID - デフォルト値は7（暗い白）です。
   * @returns {Text}
   */
  addText(x, y, text, colorId = 7) {
    return new Text(this.#svgVideo, x, y, text, colorId);
  }

  /**
   * スプライトの追加
   * @param {number} x x座標
   * @param {number} y y座標
   * @param {number[][]} pattern パターン - 色IDの2次元配列で指定します。
   * @returns {Sprite}
   */
  addSprite(x, y, pattern) {
    return new Sprite(this.#svgVideo, x, y, pattern);
  }
}

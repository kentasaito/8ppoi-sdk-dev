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

  constructor(svgVideo) {
    this.#svgVideo = svgVideo;
    this.#svgVideo.style.backgroundColor = "hsl(0, 0%, 0%)";
    this.#svgVideo.style.overflow = "hidden";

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

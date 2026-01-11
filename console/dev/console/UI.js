/**
 * UI クラス
 */
export class UI {
  #onReset;

  #audio;
  #video;
  #core;

  #svgReset;
  #imgArtwork;
  #inputGain;
  #inputSaturation;
  #buttonFullscreen;
  #buttonPauseResume;
  #buttonStep;
  #selectFps;

  /**
   * リセット
   *
   * カートリッジをリセットします。
   * @returns {void}
   */
  _reset() {
    this.#svgReset.remove();
    this.#imgArtwork.remove();
    this.#onReset();
    this._resume();
  }

  /**
   * ゲインの設定
   *
   * ゲインを設定します。
   * @param {number} gain ゲイン
   * @returns {void}
   */
  _setGain(gain) {
    this.#audio.setGain(gain);
    this.#inputGain.value = gain;
  }

  /**
   * 彩度の設定
   *
   * 彩度を設定します。
   * @param {number} saturation 彩度
   * @returns {void}
   */
  _setSaturation(saturation) {
    this.#video._setSaturation(saturation);
    this.#inputSaturation.value = saturation;
  }

  /**
   * フルスクリーン
   *
   * フルスクリーン表示にします。
   * @returns {void}
   */
  _fullscreen() {
    this.#video.fullscreen();
  }

  /**
   * フレームの再開
   *
   * フレームを再開します。
   * @returns {void}
   */
  _resume() {
    this.#audio.setGain(parseFloat(this.#inputGain.value));
    this.#core.resume();
    this.#buttonPauseResume.innerHTML = "一時停止(<u>P</u>)";
    this.#buttonStep.disabled = true;
  }

  /**
   * フレームの停止
   *
   * フレームを停止します。
   * @returns {void}
   */
  _pause() {
    this.#audio.setGain(0);
    this.#core.pause();
    this.#buttonPauseResume.innerHTML = "再開(<u>P</u>)";
    this.#buttonStep.disabled = false;
  }

  /**
   * フレームのステップ実行
   *
   * 1フレームを実行します。
   * @returns {void}
   */
  _step() {
    this.#core.step();
  }

  /**
   * FPSの変更
   *
   * FPSを変更します。
   * @param {number} fps FPS
   * @returns {void}
   */
  _setFps(fps) {
    this.#core.setFps(fps);
    this.#selectFps.value = fps;
  }

  #addEventListeners() {
    this.#inputGain.addEventListener("input", () => {
      this._setGain(parseFloat(this.#inputGain.value));
    });

    this.#inputSaturation.addEventListener("input", () => {
      this._setSaturation(parseFloat(this.#inputSaturation.value));
    });

    this.#buttonFullscreen.addEventListener("click", () => {
      this._fullscreen();
    });

    this.#buttonPauseResume.addEventListener("click", () => {
      if (!this.#core.isHalted()) {
        this._pause();
      } else {
        this._resume();
      }
    });

    this.#buttonStep.addEventListener("click", () => {
      this._step();
    });

    this.#selectFps.addEventListener("change", () => {
      this._setFps(parseInt(this.#selectFps.value));
    });

    this.#svgReset.addEventListener("click", () => {
      this._reset();
    });
  }

  constructor({ onReset, audio, video, core }) {
    this.#onReset = onReset;
    this.#audio = audio;
    this.#video = video;
    this.#core = core;

    this.#svgReset = document.getElementById("svgReset");
    this.#imgArtwork = document.getElementById("imgArtwork");
    this.#inputGain = document.getElementById("inputGain");
    this.#inputSaturation = document.getElementById("inputSaturation");
    this.#buttonFullscreen = document.getElementById("buttonFullscreen");
    this.#buttonPauseResume = document.getElementById("buttonPauseResume");
    this.#buttonStep = document.getElementById("buttonStep");
    this.#selectFps = document.getElementById("selectFps");

    this.#addEventListeners();

    this._setGain(parseFloat(this.#inputGain.value));
    this._setFps(parseInt(this.#selectFps.value));
  }

  onError(e) {
    this._pause();
    console.error(e);
    this.#buttonPauseResume.style.backgroundColor = "hsl(0, 100%, 90%)";
    this.#buttonPauseResume.disabled = true;
    this.#buttonStep.style.backgroundColor = "hsl(0, 100%, 90%)";
    this.#buttonStep.disabled = true;
  }
}

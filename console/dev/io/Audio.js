import { Note } from "./audio/Note.js";
import { Channel } from "./audio/Channel.js";
import { Playback } from "./audio/Playback.js";

/**
 * Audio クラス
 *
 * Audioクラスはカートリッジにスコアの操作を提供します。
 */
export class Audio {
  #channels;
  #playbacks;

  /**
   * @private
   */
  audioContext;

  /**
   * @private
   */
  gainNode;

  /**
   * @private
   */
  setGain(gain) {
    this.gainNode.gain.value = gain;
  }

  /**
   * @private
   */
  onFrame() {
    this.#playbacks.forEach((playback) => {
      playback.onFrame();
    });
    this.#playbacks = this.#playbacks.filter((playback) => !playback.ended);
  }

  constructor(audioContext) {
    this.#channels = [];
    this.#playbacks = [];

    this.audioContext = audioContext;
    this.gainNode = this.audioContext.createGain();
    this.gainNode.connect(this.audioContext.destination);
  }

  /**
   * スコアの再生の開始
   *
   * スコアの再生の開始します。
   * 返り値を保持することで再生中にスコアの再生を管理できます。
   * @param {Note[][]} score スコア - 各チャンネルごとのノートの配列です。
   * @returns {Playback}
   */
  play(score) {
    score.forEach((notes, channelId) => {
      if (!notes) return;
      notes = notes.map((options) => new Note(options));
      if (!this.#channels[channelId]) {
        this.#channels[channelId] = new Channel(
          this.audioContext,
          this.gainNode,
        );
      }
    });
    const playback = new Playback(this.#channels, score);
    this.#playbacks.push(playback);
    return playback;
  }
}

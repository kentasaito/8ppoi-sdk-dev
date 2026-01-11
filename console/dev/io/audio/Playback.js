import { Track } from "./Track.js";

/**
 * Playback クラス
 *
 * Playbackクラスは再生中のスコアの管理を提供します。
 */
export class Playback {
  #tracks;

  ended;

  constructor(channels, score) {
    this.#tracks = [];
    score.forEach((notes, channelId) => {
      this.#tracks.push(new Track(channels[channelId], structuredClone(notes)));
    });

    this.ended = false;
  }

  onFrame() {
    if (this.ended) return;
    this.#tracks.forEach((track) => {
      track.onFrame();
    });
    this.#tracks = this.#tracks.filter((track) => !track.ended);
    if (this.#tracks.length === 0) {
      this.stop();
    }
  }

  /**
   * スコアの再生の停止
   *
   * 全てのチャンネルの発音を停止し、スコアの再生を停止します。
   * @returns {void}
   */
  stop() {
    this.#tracks.forEach((track) => {
      track.stop();
    });
    this.ended = true;
  }
}

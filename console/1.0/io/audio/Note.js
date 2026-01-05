/**
 * Note クラス
 *
 * Noteクラスは1個の発音情報を保持します。
 */
export class Note {
  /**
   * ノートナンバー - 整数で指定します。440Hzからの半音単位です。
   * @type {number}
   */
  noteNumber;

  /**
   * 発音の長さ - 発音の長さをフレーム数で指定します。
   * @type {number}
   */
  duration;

  constructor({
    gain,
    type,
    noteNumber,
    duration,
  }) {
    this.gain = gain;
    this.type = type;
    this.noteNumber = noteNumber;
    this.duration = duration;
  }
}

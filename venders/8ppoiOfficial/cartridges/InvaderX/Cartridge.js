/** @typedef {import("../../../../console/1.0/io/Input.js").Input} Input */
/** @typedef {import("../../../../console/1.0/io/Audio.js").Audio} Audio */
/** @typedef {import("../../../../console/1.0/io/Video.js").Video} Video */

import * as scores from "./audio/scores.js";
import * as sprites from "./video/sprites.js";

/**
 * Cartridge クラス
 */
export class Cartridge {
  /**
   * 難易度
   */
  difficulty = 10;

  /**
   * ゲームオーバーか否か
   */
  isGameOver;

  /**
   * スコア
   */
  score;

  /**
   * 効果音のプレイバック
   */
  sfx;

  /**
   * ファイターのスプライト
   */
  fighter;

  /**
   * インベーダーのスプライト
   */
  invader;

  /**
   * ビームのスプライト
   */
  beam;

  /**
   * スコア表示のテキスト
   */
  result;

  /**
   * @param {{
   *   input: Input,
   *   audio: Audio,
   *   video: Video
   * }} io
   */
  constructor({ input, audio, video }) {
    this.audio = audio;
    this.input = input;
    this.video = video;
    this.video.setViewBox(0, 0, 20, 15);
  }

  onReset() {
    this.startGame();
  }

  /**
   * ゲームの開始
   */
  startGame() {
    this.isGameOver = false;
    this.score = 0;

    this.fighter?.remove();
    this.fighter = this.video.addSprite(0, 12, sprites.fighter);
    this.invader?.remove();
    this.invader = this.video.addSprite(0, 0, sprites.invader);
    this.beam?.remove();
    delete this.beam;
    this.result?.remove();
  }

  /**
   * ビームの発射
   */
  shoot() {
    this.sfx?.stop();
    this.sfx = this.audio.play(scores.shoot);

    this.beam = this.video.addSprite(
      this.fighter.x,
      this.fighter.y - 1,
      sprites.beam,
    );
  }

  /**
   * ビームの命中
   */
  hit() {
    this.score++;

    this.sfx?.stop();
    this.sfx = this.audio.play(scores.hit);

    this.beam.remove();
    delete this.beam;

    this.invader.x = Math.floor(Math.random() * 5) * 4;
    this.invader.y = 0;
  }

  /**
   * ゲームオーバー
   */
  gameOver() {
    this.isGameOver = true;

    this.sfx?.stop();
    this.sfx = this.audio.play(scores.gameOver);

    this.result = this.video.addText(
      10 - this.score.toString().length * 2,
      3,
      this.score,
    );
  }

  onFrame() {
    // ゲームオーバなら
    if (this.isGameOver) {
      // b0が押されて効果音が終わっていればゲームの開始
      if (this.input.pads[0].justPressed.b0 && this.sfx.ended) {
        this.startGame();
      }
      return;
    }

    // インベーダーの移動
    if (Math.random() < (this.score + this.difficulty) / 100) {
      this.invader.y++;
    }

    // ビームの移動
    if (this.beam) {
      this.beam.y--;
      if (this.beam.y < -1) {
        this.beam.remove();
        delete this.beam;
      }
    }

    // b1が押されてビームが発射済みではなければビームの発射
    if (this.input.pads[0].justPressed.b1 && !this.beam) {
      this.shoot();
    }

    // 当たり判定
    if (
      this.beam && this.beam.x === this.invader.x &&
      this.beam.y < this.invader.y + 3
    ) {
      this.hit();
    }

    // ミス判定
    if (this.invader.y === this.fighter.y) {
      this.gameOver();
    }

    // 左右ボタンが押されて画面からはみ出さなければファイターの移動
    if (this.input.pads[0].justPressed.left && this.fighter.x > 0) {
      this.fighter.x -= 4;
    }
    if (this.input.pads[0].justPressed.right && this.fighter.x < 16) {
      this.fighter.x += 4;
    }
  }
}

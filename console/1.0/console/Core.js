export class Core {
  #callback;
  #fps;
  #isHalted;

  #numProcessedFrames;
  #numDroppedFrames;
  #numSkippedFrames;

  #resumedTime;
  #timeoutId;

  #loop(time) {
    if (this.#isHalted) return;
    const frameIndex = Math.floor(
      (time - this.#resumedTime) * this.#fps / 1000,
    );
    const dueFrameIndex = frameIndex - this.#numDroppedFrames;
    if (dueFrameIndex > this.#numProcessedFrames) {
      this.#numDroppedFrames += dueFrameIndex - this.#numProcessedFrames;
      console.debug("dropped", {
        frameIndex,
        numDroppedFrames: this.#numDroppedFrames,
      });
    }
    if (dueFrameIndex >= this.#numProcessedFrames) {
      this.#callback();
      this.#numProcessedFrames++;
    } else {
      this.#numSkippedFrames++;
    }
    // requestAnimationFrame((time) => this.#loop(time));
  }

  #loop2() {
    if (this.#isHalted) return;
    this.#callback();
    this.#timeoutId = setTimeout(() => this.#loop2(), 1000 / this.#fps);
  }

  isHalted() {
    return this.#isHalted;
  }

  resume() {
    this.#isHalted = false;
    this.#numProcessedFrames = 0;
    this.#numDroppedFrames = 0;
    this.#numSkippedFrames = 0;
    this.#resumedTime = performance.now();
    this.#timeoutId = setTimeout(() => this.#loop2(), 1000 / this.#fps);
    // requestAnimationFrame((time) => this.#loop(time));
  }

  pause() {
    this.#isHalted = true;
    clearTimeout(this.#timeoutId);
  }

  step() {
    this.pause();
    this.#callback();
  }

  setFps(fps) {
    this.#fps = fps;
    if (!this.#isHalted) {
      this.pause();
      this.resume();
    }
  }

  constructor({ onFrame, onError }) {
    this.#callback = () => {
      try {
        onFrame();
      } catch (e) {
        onError(e);
      }
    };
    this.pause();
  }
}

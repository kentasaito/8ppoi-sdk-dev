export class IO {
  static assignButtonEvents(pads) {
    globalThis.addEventListener("keydown", (e) => {
      pads.forEach((pad) => {
        pad.onButtonPress(e);
      });
    });
    globalThis.addEventListener("keyup", (e) => {
      pads.forEach((pad) => {
        pad.onButtonRelease(e);
      });
    });
  }

  static createAudioContext() {
    return new AudioContext();
  }

  static getVideoElement() {
    return document.getElementById("svgVideo");
  }
}

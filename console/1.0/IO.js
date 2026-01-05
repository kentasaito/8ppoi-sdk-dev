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
//    document.getElementById("buttonRight").addEventListener("mousedown", (e) => {
//      pads[0].onButtonPress(e);
//    });
  }

  static createAudioContext() {
    return new AudioContext();
  }

  static getVideoElement() {
    return document.getElementById("svgVideo");
  }
}

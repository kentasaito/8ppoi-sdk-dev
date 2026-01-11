import { PadButtons } from "./io/input/PadButtons.js";

const padButtons = new PadButtons();

const pads = Object.entries(padButtons).reduce((acc, [key, arr]) => {
  arr.forEach((v, i) => {
    acc[i] ??= {};
    acc[i][key] = v;
  });
  return acc;
}, []);

const flipped = pads.map((pad) =>
  Object.fromEntries(
    Object.entries(pad).map(([k, v]) => [v, k]),
  )
);

export class IO {
  static numPads() {
    return flipped.length;
  }

  static padButtons() {
    return Object.keys(padButtons);
  }

  static assignButtonEvents(pads) {
    globalThis.addEventListener("keydown", (e) => {
      if (e.repeat) return;
      flipped.forEach((pad, i) => {
        if (pad[e.key]) {
          pads[i].onButtonPress(pad[e.key]);
        }
      });
    });
    globalThis.addEventListener("keyup", (e) => {
      flipped.forEach((pad, i) => {
        if (pad[e.key]) {
          pads[i].onButtonRelease(pad[e.key]);
        }
      });
    });

    document.querySelectorAll("#buttons button").forEach((button) => {
      button.addEventListener("mousedown", () => {
        pads[0].onButtonPress(button.dataset.id);
      });
    });
  }

  static createAudioContext() {
    return new AudioContext();
  }

  static getVideoElement() {
    return document.getElementById("svgVideo");
  }

  static getBackdropElement() {
    return document.getElementById("rectBackdrop");
  }
}

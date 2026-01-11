import { Input } from "./io/Input.js";
import { Audio } from "./io/Audio.js";
import { Video } from "./io/Video.js";
import { IO } from "./IO.js";
import { Core } from "./console/Core.js";
import { UI } from "./console/UI.js";

export class Console {
  constructor(Cartridge) {
    const input = new Input(IO.numPads(), IO.padButtons());
    IO.assignButtonEvents(input.pads);
    const audio = new Audio(IO.createAudioContext());
    const video = new Video(IO.getVideoElement(), IO.getBackdropElement());

    const cartridge = new Cartridge({
      input,
      audio,
      video,
    });

    const core = new Core({
      onReset: () => {
        cartridge.onReset();
      },
      onFrame: () => {
        audio.onFrame();
        cartridge.onFrame();
        input.onFrame();
      },
      onError: (e) => {
        ui.onError(e);
      },
    });

    const ui = new UI({
      onReset: () => {
        cartridge.onReset();
      },
      audio,
      video,
      core,
    });
  }
}

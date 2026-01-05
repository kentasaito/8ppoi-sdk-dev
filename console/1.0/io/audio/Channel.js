export class Channel {
  #audioContext;
  #destination;
  #oscillatorNode;

  noteOff() {
    if (this.#oscillatorNode) {
      this.#oscillatorNode.stop();
      this.#oscillatorNode = undefined;
    }
  }

  noteOn(note) {
    this.noteOff();
    this.#oscillatorNode = this.#audioContext.createOscillator();
    this.#oscillatorNode.frequency.cancelScheduledValues(0);
    this.#oscillatorNode.frequency.value = 440 * 2 ** (note.noteNumber / 12);
    this.#oscillatorNode.connect(this.#destination);
    this.#oscillatorNode.start();
  }

  constructor(audioContext, destination) {
    this.#audioContext = audioContext;
    this.#destination = destination;
  }
}

export class Track {
  #channel;
  #notes;
  #note;

  ended;

  constructor(channel, notes) {
    this.#channel = channel;
    this.#notes = notes;
    this.#note = this.#notes.shift();
    this.#channel.noteOn(this.#note);

    this.ended = false;
  }

  onFrame() {
    if (this.ended) return;
    this.#note.duration--;
    if (this.#note.duration === 0) {
      if (this.#notes.length) {
        const lastNote = this.#note;
        this.#note = this.#notes.shift();
        this.#note.gain ??= lastNote.gain;
        this.#note.ramp ??= lastNote.ramp;
        this.#note.type ??= lastNote.type;
        this.#channel.noteOn(this.#note);
      } else {
        this.stop();
      }
    }
  }

  stop() {
    this.#channel.noteOff();
    this.ended = true;
  }
}

/** Serializes writes and preserves the unsaved head on failure. */
export class LexSaveQueue<T> {
  private items: T[] = [];
  private inFlight: Promise<void> | null = null;

  get size() {
    return this.items.length;
  }

  push(item: T) {
    this.items.push(item);
  }

  some(predicate: (item: T) => boolean) {
    return this.items.some(predicate);
  }

  flush(write: (item: T) => Promise<void>): Promise<void> {
    if (this.inFlight) return this.inFlight;
    if (!this.items.length) return Promise.resolve();
    // Set inFlight before calling user code, even when write resolves synchronously.
    this.inFlight = Promise.resolve().then(async () => {
      while (this.items.length) {
        await write(this.items[0]);
        this.items.shift();
      }
    }).finally(() => {
      this.inFlight = null;
    });
    return this.inFlight;
  }
}

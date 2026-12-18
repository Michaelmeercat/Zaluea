/** Object pool with a dense list of live items (no per-frame allocation). */
export class Pool<T extends { alive: boolean }> {
  items: T[] = [];
  private free: T[] = [];

  constructor(private make: () => T, prealloc: number, private cap: number) {
    for (let i = 0; i < prealloc; i++) this.free.push(make());
  }

  get count(): number {
    return this.items.length;
  }

  spawn(): T | null {
    if (this.items.length >= this.cap) return null;
    const o = this.free.pop() ?? this.make();
    o.alive = true;
    this.items.push(o);
    return o;
  }

  /** Drop dead items from the live list. Call once per step. */
  compact(): void {
    const arr = this.items;
    let j = 0;
    for (let i = 0; i < arr.length; i++) {
      const o = arr[i];
      if (o.alive) arr[j++] = o;
      else this.free.push(o);
    }
    arr.length = j;
  }

  clear(): void {
    for (const o of this.items) {
      o.alive = false;
      this.free.push(o);
    }
    this.items.length = 0;
  }
}

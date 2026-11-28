import type { Track } from 'shoukaku';

export class MusicQueue {
  private tracks: Track[] = [];

  add(track: Track): void {
    this.tracks.push(track);
  }

  addMany(tracks: Track[]): void {
    this.tracks.push(...tracks);
  }

  getNext(): Track | undefined {
    return this.tracks.shift();
  }

  getAll(): Track[] {
    return [...this.tracks];
  }

  get size(): number {
    return this.tracks.length;
  }

  clear(): void {
    this.tracks = [];
  }

  shuffle(): void {
    for (let i = this.tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [this.tracks[i], this.tracks[j]] = [this.tracks[j], this.tracks[i]];
    }
  }
}

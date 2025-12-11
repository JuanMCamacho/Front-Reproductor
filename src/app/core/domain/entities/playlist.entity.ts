import { Track } from '../entities/track.entity';

export class Playlist {
  constructor(
    public readonly id: string,
    public readonly name: string,
    private tracks: Track[] = []
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.id || this.id.trim() === '') {
      throw new Error('Playlist ID is required');
    }
    if (!this.name || this.name.trim() === '') {
      throw new Error('Playlist name is required');
    }
  }

  getTracks(): Track[] {
    return [...this.tracks];
  }

  addTrack(track: Track): void {
    if (!this.tracks.find(t => t.id === track.id)) {
      this.tracks.push(track);
    }
  }

  setTracks(tracks: Track[]): void {
    this.tracks = [...tracks];
  }

  getTrackAt(index: number): Track | null {
    return this.tracks[index] || null;
  }

  getTrackCount(): number {
    return this.tracks.length;
  }

  getTrackIndex(trackId: string): number {
    return this.tracks.findIndex(t => t.id === trackId);
  }
}

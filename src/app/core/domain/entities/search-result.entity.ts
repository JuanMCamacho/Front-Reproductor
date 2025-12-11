import { Track } from './track.entity';

export class Artist {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly genre: string,
    public readonly imageUrl: string,
    public readonly followers?: number
  ) {}
}

export class AlbumSearch {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly artist: string,
    public readonly releaseYear: number,
    public readonly imageUrl: string,
    public readonly totalTracks?: number
  ) {}
}

export class PlaylistSearch {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly imageUrl: string,
    public readonly totalTracks: number
  ) {}
}

export class SearchResult {
  constructor(
    public readonly tracks: Track[],
    public readonly artists: Artist[],
    public readonly albums: AlbumSearch[],
    public readonly playlists: PlaylistSearch[]
  ) {}

  hasResults(): boolean {
    return this.tracks.length > 0 || 
           this.artists.length > 0 || 
           this.albums.length > 0 || 
           this.playlists.length > 0;
  }

  getTotalResults(): number {
    return this.tracks.length + 
           this.artists.length + 
           this.albums.length + 
           this.playlists.length;
  }
}

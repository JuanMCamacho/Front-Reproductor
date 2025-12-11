export interface Track {
  id: string;
  name: string;
  artist: string;
  album: string;
  duration: number;
  previewUrl?: string;
  imageUrl: string;
  spotifyUrl?: string;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
}

export interface SpotifyTrack {
  id: string;
  name: string;
  duration_ms: number;
  preview_url: string | null;
  external_urls: {
    spotify: string;
  };
  album: {
    name: string;
    images: Array<{
      url: string;
      height: number;
      width: number;
    }>;
  };
  artists: Array<{
    name: string;
  }>;
}

export interface SpotifySearchResponse {
  tracks: {
    items: SpotifyTrack[];
  };
}

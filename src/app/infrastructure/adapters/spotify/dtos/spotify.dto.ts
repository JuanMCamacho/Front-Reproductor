export interface SpotifyImageDTO {
  url: string;
  height: number;
  width: number;
}

export interface SpotifyArtistDTO {
  id: string;
  name: string;
  uri: string;
}

export interface SpotifyAlbumDTO {
  id: string;
  name: string;
  images: SpotifyImageDTO[];
  release_date: string;
}

export interface SpotifyTrackDTO {
  id: string;
  name: string;
  artists: SpotifyArtistDTO[];
  album: SpotifyAlbumDTO;
  duration_ms: number;
  preview_url: string | null;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifySearchResponseDTO {
  tracks: {
    items: SpotifyTrackDTO[];
  };
}

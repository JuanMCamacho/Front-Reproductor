import { Injectable, signal } from '@angular/core';
import { Track, SpotifySearchResponse, SpotifyTrack } from '../models/track.model';

@Injectable({
  providedIn: 'root'
})
export class SpotifyService {
  private readonly CLIENT_ID = 'ffdfaa97cfe04037a348c3458be064f0';
  private readonly CLIENT_SECRET = '852891f2b8544798acad48cbc39b4115';
  private accessToken = signal<string | null>(null);

  constructor() {
    this.initializeAuth();
  }

  private async initializeAuth(): Promise<void> {
    try {
      const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': 'Basic ' + btoa(`${this.CLIENT_ID}:${this.CLIENT_SECRET}`)
        },
        body: 'grant_type=client_credentials'
      });

      const data = await response.json();
      this.accessToken.set(data.access_token);
    } catch (error) {
      console.error('Error al autenticar con Spotify:', error);
    }
  }


  async searchTracks(query: string): Promise<Track[]> {
    if (!this.accessToken() || !query.trim()) {
      return [];
    }

    try {
      const response = await fetch(
        `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=20`,
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken()}`
          }
        }
      );

      const data: SpotifySearchResponse = await response.json();
      return this.mapSpotifyTracksToTracks(data.tracks.items);
    } catch (error) {
      console.error('Error al buscar canciones:', error);
      return [];
    }
  }

  async searchAll(query: string): Promise<any> {
    if (!this.accessToken() || !query.trim()) {
      return { tracks: [], artists: [], albums: [], playlists: [] };
    }

    try {
      const response = await fetch(
        `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track,artist,album,playlist&limit=10`,
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken()}`
          }
        }
      );

      if (!response.ok) {
        console.warn('Spotify API error:', response.status, response.statusText);
        return { tracks: [], artists: [], albums: [], playlists: [] };
      }

      const data = await response.json();
      
      return {
        tracks: data.tracks?.items || [],
        artists: data.artists?.items || [],
        albums: data.albums?.items || [],
        playlists: data.playlists?.items || []
      };
    } catch (error) {
      console.error('Error al buscar:', error);
      return { tracks: [], artists: [], albums: [], playlists: [] };
    }
  }


  async getTopTracks(): Promise<Track[]> {
    const popularSearches = ['pop hits', 'rock classics', 'hip hop'];
    const randomSearch = popularSearches[Math.floor(Math.random() * popularSearches.length)];
    return this.searchTracks(randomSearch);
  }


  private mapSpotifyTracksToTracks(spotifyTracks: SpotifyTrack[]): Track[] {
    return spotifyTracks.map(track => ({
      id: track.id,
      name: track.name,
      artist: track.artists.map(artist => artist.name).join(', '),
      album: track.album.name,
      duration: track.duration_ms,
      previewUrl: track.preview_url ?? undefined,
      imageUrl: track.album.images[0]?.url || 'assets/default-cover.png',
      spotifyUrl: track.external_urls.spotify
    }));
  }


  async getDefaultPlaylist(): Promise<Track[]> {
    const searches = ['Blinding Lights', 'Levitating', 'Starboy', 'Shape of You', 'Peaches'];
    const tracks: Track[] = [];
    
    for (const query of searches) {
      const results = await this.searchTracks(query);
      if (results.length > 0 && results[0].previewUrl) {
        tracks.push(results[0]);
      }
    }

    if (tracks.length > 0) {
      return tracks;
    }

    
    const defaultTracks: Track[] = [
      {
        id: '1',
        name: 'Bohemian Rhapsody',
        artist: 'Queen',
        album: 'A Night at the Opera',
        duration: 354000,
        imageUrl: 'https://i.scdn.co/image/ab67616d0000b2731b11425e8bfa5d8ab245c617'
      },
      {
        id: '2',
        name: 'Stairway to Heaven',
        artist: 'Led Zeppelin',
        album: 'Led Zeppelin IV',
        duration: 482000,
        imageUrl: 'https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69'
      },
      {
        id: '3',
        name: 'Hotel California',
        artist: 'Eagles',
        album: 'Hotel California',
        duration: 391000,
        imageUrl: 'https://i.scdn.co/image/ab67616d0000b273b2270e1e0a7b43ef4e7e9fe7'
      },
      {
        id: '4',
        name: 'Imagine',
        artist: 'John Lennon',
        album: 'Imagine',
        duration: 183000,
        imageUrl: 'https://i.scdn.co/image/ab67616d0000b2737fda808e41e3f5c1e5e5b8e7'
      },
      {
        id: '5',
        name: 'Sweet Child O\' Mine',
        artist: 'Guns N\' Roses',
        album: 'Appetite for Destruction',
        duration: 356000,
        imageUrl: 'https://i.scdn.co/image/ab67616d0000b27321ebf49b3292c3f0f575f0f5'
      }
    ];

    return defaultTracks;
  }
}

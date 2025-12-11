import { Injectable, inject } from '@angular/core';
import { IMusicRepository } from '../../../core/domain/repositories/music.repository';
import { Track } from '../../../core/domain/entities/track.entity';
import { SearchResult, Artist, AlbumSearch, PlaylistSearch } from '../../../core/domain/entities/search-result.entity';
import { SpotifyService } from '../../../services/spotify.service';

@Injectable()
export class SpotifyMusicRepository implements IMusicRepository {
  private readonly spotifyService = inject(SpotifyService);
  
  async getDefaultPlaylist(): Promise<Track[]> {
    try {
      const spotifyTracks = await this.spotifyService.getDefaultPlaylist();
      if (spotifyTracks.length > 0) {
        return spotifyTracks.map(t => new Track(
          t.id,
          t.name,
          t.artist,
          t.album,
          t.duration,
          t.imageUrl || '',
          t.previewUrl || '',
          t.spotifyUrl || ''
        ));
      }
    } catch (error) {
      console.warn('Error al obtener playlist de Spotify, usando fallback:', error);
    }
    
    return this.getFallbackTracks().slice(0, 10);
  }

  async searchTracks(query: string): Promise<Track[]> {
    try {
      const spotifyTracks = await this.spotifyService.searchTracks(query);
      if (spotifyTracks.length > 0) {
        return spotifyTracks.map(t => new Track(
          t.id,
          t.name,
          t.artist,
          t.album,
          t.duration,
          t.imageUrl || '',
          t.previewUrl || '',
          t.spotifyUrl || ''
        ));
      }
    } catch (error) {
      console.warn('Error al buscar en Spotify, usando fallback:', error);
    }
    
    const allTracks = this.getFallbackTracks();
    const lowerQuery = query.toLowerCase();
    
    return allTracks.filter(track => 
      track.name.toLowerCase().includes(lowerQuery) ||
      track.artist.toLowerCase().includes(lowerQuery) ||
      track.album.toLowerCase().includes(lowerQuery)
    );
  }

  async search(query: string): Promise<SearchResult> {
    try {
      const data = await this.spotifyService.searchAll(query);
      
      const tracks = (data.tracks || [])
        .filter((track: any) => track && track.id && track.name)
        .map((track: any) => new Track(
          track.id,
          track.name,
          track.artists?.map((a: any) => a.name).join(', ') || 'Unknown Artist',
          track.album?.name || 'Unknown Album',
          track.duration_ms || 0,
          track.album?.images?.[0]?.url || '',
          track.preview_url || '',
          track.external_urls?.spotify || ''
        ));

      const artists = (data.artists || [])
        .filter((artist: any) => artist && artist.id && artist.name)
        .map((artist: any) => new Artist(
          artist.id,
          artist.name,
          artist.genres?.[0] || 'Music',
          artist.images?.[0]?.url || '',
          artist.followers?.total || 0
        ));

      const albums = (data.albums || [])
        .filter((album: any) => album && album.id && album.name)
        .map((album: any) => new AlbumSearch(
          album.id,
          album.name,
          album.artists?.map((a: any) => a.name).join(', ') || 'Unknown Artist',
          album.release_date ? parseInt(album.release_date.substring(0, 4)) : new Date().getFullYear(),
          album.images?.[0]?.url || '',
          album.total_tracks || 0
        ));

      const playlists = (data.playlists || [])
        .filter((playlist: any) => playlist && playlist.id && playlist.name)
        .map((playlist: any) => new PlaylistSearch(
          playlist.id,
          playlist.name,
          playlist.description || '',
          playlist.images?.[0]?.url || '',
          playlist.tracks?.total || 0
        ));

      return new SearchResult(tracks, artists, albums, playlists);
      
    } catch (error) {
      console.warn('Error en búsqueda de Spotify, usando fallback:', error);
      return this.getFallbackSearchResult(query);
    }
  }

  private getFallbackSearchResult(query: string): SearchResult {
    const allTracks = this.getFallbackTracks();
    const lowerQuery = query.toLowerCase();
    
    const tracks = allTracks.filter(track => 
      track.name.toLowerCase().includes(lowerQuery) ||
      track.artist.toLowerCase().includes(lowerQuery) ||
      track.album.toLowerCase().includes(lowerQuery)
    );

    const artistsMap = new Map<string, Artist>();
    tracks.forEach(track => {
      if (!artistsMap.has(track.artist)) {
        artistsMap.set(track.artist, new Artist(
          `artist-${track.artist.toLowerCase().replace(/\s+/g, '-')}`,
          track.artist,
          'Rock',
          track.imageUrl,
          Math.floor(Math.random() * 1000000)
        ));
      }
    });

    const albumsMap = new Map<string, AlbumSearch>();
    tracks.forEach(track => {
      if (!albumsMap.has(track.album)) {
        albumsMap.set(track.album, new AlbumSearch(
          `album-${track.album.toLowerCase().replace(/\s+/g, '-')}`,
          track.album,
          track.artist,
          2020,
          track.imageUrl,
          Math.floor(Math.random() * 15) + 5
        ));
      }
    });

    const playlists: PlaylistSearch[] = tracks.length > 0 ? [
      new PlaylistSearch(
        'playlist-1',
        `Best of ${query}`,
        `Top tracks matching "${query}"`,
        tracks[0]?.imageUrl || '',
        tracks.length
      )
    ] : [];

    return new SearchResult(
      tracks,
      Array.from(artistsMap.values()),
      Array.from(albumsMap.values()),
      playlists
    );
  }

  async getPopularTracks(): Promise<Track[]> {
    return this.getFallbackTracks();
  }

  private getFallbackTracks(): Track[] {
    const sampleAudio = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
    const sampleAudio2 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';
    const sampleAudio3 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3';
    const sampleAudio4 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3';
    const sampleAudio5 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3';
    const sampleAudio6 = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3';
    
    return [
      new Track('1', 'Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 354000, 'https://i.scdn.co/image/ab67616d0000b2731b11425e8bfa5d8ab245c617', sampleAudio, 'https://open.spotify.com/track/1'),
      new Track('2', 'Stairway to Heaven', 'Led Zeppelin', 'Led Zeppelin IV', 482000, 'https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69', sampleAudio2, 'https://open.spotify.com/track/2'),
      new Track('3', 'Hotel California', 'Eagles', 'Hotel California', 391000, 'https://i.scdn.co/image/ab67616d0000b273b2270e1e0a7b43ef4e7e9fe7', sampleAudio3, 'https://open.spotify.com/track/3'),
      new Track('4', 'Imagine', 'John Lennon', 'Imagine', 183000, 'https://i.scdn.co/image/ab67616d0000b2737fda808e41e3f5c1e5e5b8e7', sampleAudio4, 'https://open.spotify.com/track/4'),
      new Track('5', 'Sweet Child O\' Mine', 'Guns N\' Roses', 'Appetite for Destruction', 356000, 'https://i.scdn.co/image/ab67616d0000b27321ebf49b3292c3f0f575f0f5', sampleAudio5, 'https://open.spotify.com/track/5'),
      new Track('6', 'Comfortably Numb', 'Pink Floyd', 'The Wall', 382000, 'https://i.scdn.co/image/ab67616d0000b2735d48e2f56d691f9a4e4b0bdf', sampleAudio6, 'https://open.spotify.com/track/6'),
      new Track('7', 'November Rain', 'Guns N\' Roses', 'Use Your Illusion I', 537000, 'https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69', sampleAudio, 'https://open.spotify.com/track/7'),
      new Track('8', 'Smells Like Teen Spirit', 'Nirvana', 'Nevermind', 301000, 'https://i.scdn.co/image/ab67616d0000b273e175a19e530c898d167d39bf', sampleAudio2, 'https://open.spotify.com/track/8'),
      new Track('9', 'Back in Black', 'AC/DC', 'Back in Black', 255000, 'https://i.scdn.co/image/ab67616d0000b273b7f4f8f8f8f8f8f8f8f8f8f8', sampleAudio3, 'https://open.spotify.com/track/9'),
      new Track('10', 'The Trooper', 'Iron Maiden', 'Piece of Mind', 251000, 'https://i.scdn.co/image/ab67616d0000b273f8f8f8f8f8f8f8f8f8f8f8f8', sampleAudio4, 'https://open.spotify.com/track/10'),
      new Track('11', 'Paranoid', 'Black Sabbath', 'Paranoid', 170000, 'https://i.scdn.co/image/ab67616d0000b273f4f4f4f4f4f4f4f4f4f4f4f4', sampleAudio5, 'https://open.spotify.com/track/11'),
      new Track('12', 'Enter Sandman', 'Metallica', 'Metallica', 331000, 'https://i.scdn.co/image/ab67616d0000b273e8b066f70c206551210d902b', sampleAudio6, 'https://open.spotify.com/track/12'),
      new Track('13', 'One', 'Metallica', '...And Justice for All', 445000, 'https://i.scdn.co/image/ab67616d0000b273d3f8f8f8f8f8f8f8f8f8f8f8', sampleAudio, 'https://open.spotify.com/track/13'),
      new Track('14', 'Wish You Were Here', 'Pink Floyd', 'Wish You Were Here', 334000, 'https://i.scdn.co/image/ab67616d0000b273f8f8f8f8f8f8f8f8f8f8f8f8', sampleAudio2, 'https://open.spotify.com/track/14'),
      new Track('15', 'Time', 'Pink Floyd', 'The Dark Side of the Moon', 413000, 'https://i.scdn.co/image/ab67616d0000b273f4f4f4f4f4f4f4f4f4f4f4f4', sampleAudio3, 'https://open.spotify.com/track/15')
    ];
  }
}


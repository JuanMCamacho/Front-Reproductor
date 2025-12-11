import { Inject, Injectable } from '@angular/core';
import { Track } from '../../domain/entities/track.entity';
import { Playlist } from '../../domain/entities/playlist.entity';
import { IMusicRepository, MUSIC_REPOSITORY } from '../../domain/repositories/music.repository';
import { PlayerStateService } from '../state/player-state.service';

@Injectable({
  providedIn: 'root'
})
export class SearchTracksUseCase {
  constructor(
    @Inject(MUSIC_REPOSITORY) private musicRepository: IMusicRepository,
    private playerState: PlayerStateService
  ) {}

  async execute(query: string): Promise<void> {
    if (!query || query.trim() === '') {
      throw new Error('Search query cannot be empty');
    }

    const tracks = await this.musicRepository.searchTracks(query.trim());
    
    const playlist = new Playlist(
      `search-${Date.now()}`,
      `Search: "${query}"`,
      tracks
    );

    this.playerState.setPlaylist(playlist);
    
    if (tracks.length > 0) {
      this.playerState.setCurrentTrack(tracks[0]);
      this.playerState.setCurrentTrackIndex(0);
    }
  }
}

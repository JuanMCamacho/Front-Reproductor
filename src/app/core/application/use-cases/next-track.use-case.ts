import { Injectable } from '@angular/core';
import { PlayerStateService } from '../state/player-state.service';

@Injectable({
  providedIn: 'root'
})
export class NextTrackUseCase {
  constructor(private playerState: PlayerStateService) {}

  execute(): void {
    const playlist = this.playerState.playlist();
    const currentIndex = this.playerState.currentTrackIndex();

    if (!playlist) {
      throw new Error('No playlist loaded');
    }

    const trackCount = playlist.getTrackCount();
    if (trackCount === 0) {
      throw new Error('Playlist is empty');
    }

    const nextIndex = (currentIndex + 1) % trackCount;
    const nextTrack = playlist.getTrackAt(nextIndex);

    if (nextTrack) {
      this.playerState.setCurrentTrack(nextTrack);
      this.playerState.setCurrentTrackIndex(nextIndex);
      this.playerState.setCurrentTime(0);
    }
  }
}

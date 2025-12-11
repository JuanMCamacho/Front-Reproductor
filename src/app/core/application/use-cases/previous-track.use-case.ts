import { Injectable } from '@angular/core';
import { PlayerStateService } from '../state/player-state.service';

@Injectable({
  providedIn: 'root'
})
export class PreviousTrackUseCase {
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

    const previousIndex = currentIndex === 0 ? trackCount - 1 : currentIndex - 1;
    const previousTrack = playlist.getTrackAt(previousIndex);

    if (previousTrack) {
      this.playerState.setCurrentTrack(previousTrack);
      this.playerState.setCurrentTrackIndex(previousIndex);
      this.playerState.setCurrentTime(0);
    }
  }
}

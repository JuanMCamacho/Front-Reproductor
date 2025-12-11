import { Injectable } from '@angular/core';
import { PlayerStateService } from '../state/player-state.service';

@Injectable({
  providedIn: 'root'
})
export class SelectTrackUseCase {
  constructor(private playerState: PlayerStateService) {}

  execute(index: number): void {
    const playlist = this.playerState.playlist();
    
    if (!playlist) {
      throw new Error('No playlist loaded');
    }

    if (index < 0 || index >= playlist.getTrackCount()) {
      throw new Error('Invalid track index');
    }

    const track = playlist.getTrackAt(index);
    
    if (track) {
      this.playerState.setCurrentTrack(track);
      this.playerState.setCurrentTrackIndex(index);
      this.playerState.setCurrentTime(0);
    }
  }
}

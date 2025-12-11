import { Injectable } from '@angular/core';
import { PlayerStateService } from '../state/player-state.service';

@Injectable({
  providedIn: 'root'
})
export class PlayTrackUseCase {
  constructor(private playerState: PlayerStateService) {}

  execute(): void {
    const track = this.playerState.currentTrack();
    
    if (!track) {
      throw new Error('No track selected');
    }

    if (!track.hasPreview()) {
      throw new Error('Track does not have preview available');
    }

    this.playerState.setIsPlaying(true);
  }
}

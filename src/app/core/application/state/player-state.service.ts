import { Injectable, signal, Signal } from '@angular/core';
import { Track } from '../../domain/entities/track.entity';
import { Playlist } from '../../domain/entities/playlist.entity';

export interface PlayerState {
  currentTrack: Track | null;
  playlist: Playlist;
  currentTrackIndex: number;
  isPlaying: boolean;
  isShuffled: boolean;
  isRepeating: boolean;
  currentTime: number;
  volume: number;
}

@Injectable({
  providedIn: 'root'
})
export class PlayerStateService {
  private readonly _currentTrack = signal<Track | null>(null);
  private readonly _playlist = signal<Playlist>(new Playlist('default', 'Default Playlist', []));
  private readonly _currentTrackIndex = signal(0);
  private readonly _isPlaying = signal(false);
  private readonly _isShuffled = signal(false);
  private readonly _isRepeating = signal(false);
  private readonly _currentTime = signal(0);
  private readonly _volume = signal(1);

  readonly currentTrack: Signal<Track | null> = this._currentTrack.asReadonly();
  readonly playlist: Signal<Playlist> = this._playlist.asReadonly();
  readonly currentTrackIndex: Signal<number> = this._currentTrackIndex.asReadonly();
  readonly isPlaying: Signal<boolean> = this._isPlaying.asReadonly();
  readonly isShuffled: Signal<boolean> = this._isShuffled.asReadonly();
  readonly isRepeating: Signal<boolean> = this._isRepeating.asReadonly();
  readonly currentTime: Signal<number> = this._currentTime.asReadonly();
  readonly volume: Signal<number> = this._volume.asReadonly();

  setCurrentTrack(track: Track | null): void {
    this._currentTrack.set(track);
  }

  setPlaylist(playlist: Playlist): void {
    this._playlist.set(playlist);
  }

  setCurrentTrackIndex(index: number): void {
    this._currentTrackIndex.set(index);
  }

  setIsPlaying(isPlaying: boolean): void {
    this._isPlaying.set(isPlaying);
  }

  togglePlay(): void {
    this._isPlaying.update(playing => !playing);
  }

  setIsShuffled(isShuffled: boolean): void {
    this._isShuffled.set(isShuffled);
  }

  toggleShuffle(): void {
    this._isShuffled.update(shuffled => !shuffled);
  }

  setIsRepeating(isRepeating: boolean): void {
    this._isRepeating.set(isRepeating);
  }

  toggleRepeat(): void {
    this._isRepeating.update(repeating => !repeating);
  }

  setCurrentTime(time: number): void {
    this._currentTime.set(time);
  }

  setVolume(volume: number): void {
    const clampedVolume = Math.max(0, Math.min(1, volume));
    this._volume.set(clampedVolume);
  }

  reset(): void {
    this._currentTrack.set(null);
    this._playlist.set(new Playlist('default', 'Default Playlist', []));
    this._currentTrackIndex.set(0);
    this._isPlaying.set(false);
    this._isShuffled.set(false);
    this._isRepeating.set(false);
    this._currentTime.set(0);
    this._volume.set(1);
  }
}

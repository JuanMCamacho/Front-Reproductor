import { Component, input, output, signal, effect, PLATFORM_ID, inject, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Track } from '../../../core/domain/entities/track.entity';
import { PlayerStateService } from '../../../core/application/state/player-state.service';

@Component({
  selector: 'app-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="player-container">
      <article class="album-display">
        <div class="album-cover">
          <img 
            [src]="currentTrack()?.imageUrl || 'assets/default-cover.png'" 
            [alt]="currentTrack()?.name || 'Album cover'"
            class="cover-image"
          />
        </div>
        <div class="track-info">
          <h2 class="track-name">{{ currentTrack()?.name || 'Name of the song' }}</h2>
          <p class="track-artist">{{ currentTrack()?.artist || 'Artist' }} - {{ currentTrack()?.album || 'Album' }}</p>
        </div>
      </article>

      <div class="player-controls">
        <div class="progress-bar-container">
          <time class="time-current">{{ formatTime(currentTime()) }}</time>
          <div class="progress-bar" (click)="seekTo($event)">
            <div class="progress-fill" [style.width.%]="progressPercentage()"></div>
            <div class="progress-handle" [style.left.%]="progressPercentage()"></div>
          </div>
          <time class="time-total">{{ formatTime(currentTrack()?.duration || 0) }}</time>
        </div>

        <div class="control-buttons">
          <button 
            class="control-btn" 
            [class.active]="isShuffled()"
            (click)="toggleShuffle()"
            aria-label="Shuffle"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
            </svg>
          </button>

          <button 
            class="control-btn" 
            (click)="previous()"
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>

          <button 
            class="control-btn play-btn" 
            (click)="togglePlay()"
            [attr.aria-label]="isPlaying() ? 'Pause' : 'Play'"
          >
            @if (isPlaying()) {
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            } @else {
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            }
          </button>

          <button 
            class="control-btn" 
            (click)="next()"
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
            </svg>
          </button>

          <button 
            class="control-btn" 
            [class.active]="isRepeating()"
            (click)="toggleRepeat()"
            aria-label="Repeat"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .player-container {
      background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    }

    .album-display {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 2rem;
    }

    .album-cover {
      width: 280px;
      height: 280px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 40px rgba(204, 0, 0, 0.3);
      margin-bottom: 1.5rem;
      background: linear-gradient(135deg, #3a3a3a 0%, #2a2a2a 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .cover-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .album-cover:hover .cover-image {
      transform: scale(1.05);
    }

    .track-info {
      text-align: center;
      max-width: 280px;
    }

    .track-name {
      font-size: 1.25rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.5rem 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .track-artist {
      font-size: 0.95rem;
      color: #bbb;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .player-controls {
      width: 100%;
    }

    .progress-bar-container {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .time-current,
    .time-total {
      font-size: 0.875rem;
      color: #888;
      min-width: 45px;
      text-align: center;
    }

    .progress-bar {
      flex: 1;
      height: 6px;
      background-color: #3a3a3a;
      border-radius: 3px;
      position: relative;
      cursor: pointer;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #cc0000 0%, #ff0000 100%);
      border-radius: 3px;
      transition: width 0.1s linear;
    }

    .progress-handle {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 14px;
      height: 14px;
      background-color: white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .progress-bar:hover .progress-handle {
      opacity: 1;
    }

    .control-buttons {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1.5rem;
    }

    .control-btn {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 0.75rem;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .control-btn svg {
      width: 28px;
      height: 28px;
    }

    .control-btn:hover {
      background-color: rgba(255, 255, 255, 0.1);
      color: #cc0000;
    }

    .control-btn.active {
      color: #cc0000;
    }

    .play-btn {
      background-color: #cc0000;
      width: 64px;
      height: 64px;
      box-shadow: 0 4px 16px rgba(204, 0, 0, 0.4);
    }

    .play-btn svg {
      width: 32px;
      height: 32px;
    }

    .play-btn:hover {
      background-color: #ff0000;
      transform: scale(1.05);
    }

    @media (max-width: 768px) {
      .player-container {
        padding: 1.5rem;
      }

      .album-cover {
        width: 220px;
        height: 220px;
      }

      .track-name {
        font-size: 1.1rem;
      }

      .track-artist {
        font-size: 0.85rem;
      }

      .control-buttons {
        gap: 1rem;
      }

      .control-btn svg {
        width: 24px;
        height: 24px;
      }

      .play-btn {
        width: 56px;
        height: 56px;
      }

      .play-btn svg {
        width: 28px;
        height: 28px;
      }
    }
  `]
})
export class PlayerComponent implements OnDestroy {
  currentTrack = input.required<Track | null>();
  onNext = output<void>();
  onPrevious = output<void>();
  onTrackEnd = output<void>();

  private readonly playerState = inject(PlayerStateService);
  
  isPlaying = this.playerState.isPlaying;
  isShuffled = this.playerState.isShuffled;
  isRepeating = this.playerState.isRepeating;
  currentTime = signal(0);
  progressPercentage = signal(0);
  hasPreview = signal(true);

  private audioElement: HTMLAudioElement | null = null;
  private animationFrameId: number | null = null;
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private visibilityHandler: (() => void) | null = null;
  private progressInterval: number | null = null;

  constructor() {
    effect(() => {
      if (!this.isBrowser) return;

      const track = this.currentTrack();
      if (track?.previewUrl) {
        this.loadTrack(track.previewUrl);
        this.hasPreview.set(true);
      } else if (track) {
        console.warn('Esta canción no tiene preview disponible:', track.name);
        this.hasPreview.set(false);
        this.playerState.setIsPlaying(false);
        this.stopProgressSimulation();
        if (this.audioElement) {
          this.audioElement.pause();
          this.audioElement.src = '';
          this.audioElement = null;
        }
      }
    });

    effect(() => {
      if (!this.isBrowser) return;
      
      const shouldPlay = this.isPlaying();
      const track = this.currentTrack();
      
      if (!track) return;
      
      if (shouldPlay) {
        if (this.audioElement) {
          const playPromise = this.audioElement.play();
          if (playPromise !== undefined) {
            playPromise.catch(error => {
              console.warn('Audio no disponible, usando simulación:', error);
              this.startProgressSimulation();
            });
          }
        } else {
          this.startProgressSimulation();
        }
      } else {
        if (this.audioElement) {
          this.audioElement.pause();
        }
        this.stopProgressSimulation();
      }
    });

    if (this.isBrowser) {
      this.visibilityHandler = () => this.handleVisibilityChange();
      document.addEventListener('visibilitychange', this.visibilityHandler);
    }
  }

  ngOnDestroy(): void {
    this.stopProgressSimulation();
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement = null;
    }
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.visibilityHandler && this.isBrowser) {
      document.removeEventListener('visibilitychange', this.visibilityHandler);
    }
  }

  private handleVisibilityChange(): void {
    if (!this.isBrowser) return;

    if (document.hidden) {
      if (this.audioElement && !this.audioElement.paused) {
        this.audioElement.pause();
      }
      this.stopProgressSimulation();
    } else {
      if (this.isPlaying()) {
        if (this.audioElement && this.audioElement.paused) {
          this.audioElement.play().catch(error => {
            console.warn('Error al reanudar audio:', error);
          });
        }
        this.startProgressSimulation();
      }
    }
  }

  private startProgressSimulation(): void {
    if (!this.isBrowser) return;
    
    this.stopProgressSimulation();
    
    const track = this.currentTrack();
    if (!track) return;

    if (this.audioElement && !this.audioElement.paused && !this.audioElement.error) {
      return;
    }
    const duration = track.duration;
    const startTime = this.currentTime();
    const startTimestamp = Date.now();

    this.progressInterval = window.setInterval(() => {
      const elapsed = Date.now() - startTimestamp;
      const newTime = startTime + elapsed;

      if (newTime >= duration) {
        this.currentTime.set(duration);
        this.progressPercentage.set(100);
        this.stopProgressSimulation();
        
        if (this.isRepeating()) {
          this.currentTime.set(0);
          this.progressPercentage.set(0);
          this.startProgressSimulation();
        } else {
          this.playerState.setIsPlaying(false);
          this.onTrackEnd.emit();
        }
      } else {
        this.currentTime.set(newTime);
        const percentage = (newTime / duration) * 100;
        this.progressPercentage.set(percentage);
      }
    }, 100);
  }

  private stopProgressSimulation(): void {
    if (this.progressInterval !== null) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  }

  private loadTrack(url: string): void {
    if (!this.isBrowser) return;

    this.stopProgressSimulation();
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.src = '';
      this.audioElement = null;
    }

    this.currentTime.set(0);
    this.progressPercentage.set(0);

    this.audioElement = new Audio(url);
    this.audioElement.preload = 'auto';
    this.audioElement.volume = 1;
    
    this.audioElement.addEventListener('play', () => {
      this.stopProgressSimulation();
    });

    this.audioElement.addEventListener('ended', () => {
      this.stopProgressSimulation();
      if (this.isRepeating()) {
        this.currentTime.set(0);
        this.progressPercentage.set(0);
        this.playerState.setIsPlaying(true);
      } else {
        this.playerState.setIsPlaying(false);
        this.onTrackEnd.emit();
      }
    });

    this.audioElement.addEventListener('timeupdate', () => {
      if (this.audioElement && this.currentTrack()) {
        this.stopProgressSimulation();
        
        const currentMs = this.audioElement.currentTime * 1000;
        this.currentTime.set(currentMs);
        const percentage = (currentMs / this.currentTrack()!.duration) * 100;
        this.progressPercentage.set(Math.min(percentage, 100));
      }
    });

    this.audioElement.addEventListener('error', (e) => {
      console.warn('Audio no disponible, usando solo simulación visual');
      this.hasPreview.set(false);
    });

    this.playerState.setIsPlaying(true);
  }

  togglePlay(): void {
    this.playerState.togglePlay();
  }

  next(): void {
    this.onNext.emit();
  }

  previous(): void {
    this.onPrevious.emit();
  }

  toggleShuffle(): void {
    this.playerState.toggleShuffle();
  }

  toggleRepeat(): void {
    this.playerState.toggleRepeat();
  }

  seekTo(event: MouseEvent): void {
    if (!this.isBrowser || !this.currentTrack()) return;

    const progressBar = event.currentTarget as HTMLElement;
    const rect = progressBar.getBoundingClientRect();
    const percentage = (event.clientX - rect.left) / rect.width;
    const newTime = percentage * this.currentTrack()!.duration;
    
    this.currentTime.set(newTime);
    this.progressPercentage.set(percentage * 100);
    
    if (this.audioElement) {
      this.audioElement.currentTime = newTime / 1000;
    }
    
    if (this.isPlaying()) {
      this.startProgressSimulation();
    }
  }

  formatTime(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

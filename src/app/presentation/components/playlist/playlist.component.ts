import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Track } from '../../../core/domain/entities/track.entity';

@Component({
  selector: 'app-playlist',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="playlist-container">
      <header class="playlist-header">
        <h2 class="playlist-title">
          {{ title() || 'Playlist' }}
        </h2>
        <span class="track-count">{{ tracks().length }} songs</span>
      </header>

      <ul class="track-list">
        @for (track of tracks(); track track.id; let index = $index) {
          <li 
            class="track-item"
            [class.active]="currentTrackId() === track.id"
            (click)="selectTrack(index)"
            role="button"
            tabindex="0"
            (keydown.enter)="selectTrack(index)"
            (keydown.space)="selectTrack(index)"
          >
            <div class="track-number">
              @if (currentTrackId() === track.id) {
                <svg class="playing-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              } @else {
                <span>{{ index + 1 }}</span>
              }
            </div>

            <div class="track-thumbnail">
              @if (track.imageUrl) {
                <img 
                  [src]="track.imageUrl" 
                  [alt]="track.name"
                  loading="lazy"
                  decoding="async"
                  (error)="onImageError($event)"
                />
              } @else {
                <div class="placeholder-image">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
                  </svg>
                </div>
              }
            </div>

            <div class="track-details">
              <h3 class="track-name">{{ track.name }}</h3>
              <p class="track-artist">{{ track.artist }}</p>
            </div>

            <time class="track-duration">{{ formatDuration(track.duration) }}</time>
          </li>
        } @empty {
          <li class="empty-state">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
            </svg>
            <p>No tracks available</p>
          </li>
        }
      </ul>
    </aside>
  `,
  styles: [`
    .playlist-container {
      background: linear-gradient(180deg, #1a1a1a 0%, #0f0f0f 100%);
      border-radius: 12px;
      padding: 1.5rem;
      height: 100%;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
    }

    .playlist-header {
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #2a2a2a;
    }

    .playlist-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: white;
      margin: 0 0 0.5rem 0;
    }

    .track-count {
      font-size: 0.875rem;
      color: #888;
    }

    .track-list {
      list-style: none;
      margin: 0;
      padding: 0;
      overflow-y: auto;
      flex: 1;
      scrollbar-width: thin;
      scrollbar-color: #cc0000 #2a2a2a;
      contain: layout style paint;
    }

    .track-list::-webkit-scrollbar {
      width: 8px;
    }

    .track-list::-webkit-scrollbar-track {
      background: #2a2a2a;
      border-radius: 4px;
    }

    .track-list::-webkit-scrollbar-thumb {
      background: #cc0000;
      border-radius: 4px;
    }

    .track-list::-webkit-scrollbar-thumb:hover {
      background: #ff0000;
    }

    .track-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 0.2s ease;
      margin-bottom: 0.5rem;
      will-change: background-color;
    }

    .track-item:hover {
      background-color: rgba(204, 0, 0, 0.1);
    }

    .track-item.active {
      background-color: rgba(204, 0, 0, 0.2);
      border-left: 3px solid #cc0000;
    }

    .track-number {
      width: 24px;
      text-align: center;
      color: #888;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .track-item.active .track-number {
      color: #cc0000;
    }

    .playing-icon {
      width: 16px;
      height: 16px;
      animation: pulse 1.5s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }

    .track-thumbnail {
      width: 48px;
      height: 48px;
      border-radius: 6px;
      overflow: hidden;
      flex-shrink: 0;
      background-color: #2a2a2a;
      position: relative;
    }

    .track-thumbnail img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .placeholder-image {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
    }

    .placeholder-image svg {
      width: 24px;
      height: 24px;
      color: #666;
    }

    .track-details {
      flex: 1;
      min-width: 0;
    }

    .track-name {
      font-size: 0.95rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.25rem 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .track-item.active .track-name {
      color: #cc0000;
    }

    .track-artist {
      font-size: 0.8rem;
      color: #888;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .track-duration {
      font-size: 0.85rem;
      color: #888;
      font-weight: 500;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 1rem;
      color: #666;
      text-align: center;
    }

    .empty-state svg {
      width: 64px;
      height: 64px;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .empty-state p {
      margin: 0;
      font-size: 1rem;
    }

    @media (max-width: 768px) {
      .playlist-container {
        padding: 1rem;
      }

      .playlist-title {
        font-size: 1.25rem;
      }

      .track-item {
        gap: 0.75rem;
        padding: 0.625rem;
      }

      .track-thumbnail {
        width: 40px;
        height: 40px;
      }

      .track-name {
        font-size: 0.875rem;
      }

      .track-artist,
      .track-duration {
        font-size: 0.75rem;
      }
    }
  `]
})
export class PlaylistComponent {
  tracks = input.required<Track[]>();
  currentTrackId = input<string | null>(null);
  title = input<string>('Playlist');
  onTrackSelect = output<number>();

  selectTrack(index: number): void {
    this.onTrackSelect.emit(index);
  }

  formatDuration(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }
}

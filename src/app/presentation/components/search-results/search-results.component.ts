import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchResult } from '../../../core/domain/entities/search-result.entity';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="search-results-container">
      <!-- Botón de volver al home -->
      <div class="back-button-container">
        <button class="back-button" (click)="onBackToHome.emit()">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          <span>Volver al inicio</span>
        </button>
      </div>

      @if (searchResults() && searchResults()!.hasResults()) {
        <div class="results-wrapper">
          <!-- Tracks -->
          @if (searchResults()!.tracks.length > 0) {
            <div class="result-section">
              <h2 class="section-title">Tracks</h2>
              <div class="tracks-grid">
                @for (track of searchResults()!.tracks; track $index) {
                  <article 
                    class="track-card"
                    (click)="onTrackClick.emit($index)"
                  >
                    <img [src]="track.imageUrl" [alt]="track.name" class="track-image">
                    <div class="track-info">
                      <h3 class="track-name">{{ track.name }}</h3>
                      <p class="track-artist">{{ track.artist }}</p>
                      <p class="track-album">{{ track.album }}</p>
                    </div>
                  </article>
                }
              </div>
            </div>
          }

          <!-- Artists -->
          @if (searchResults()!.artists.length > 0) {
            <div class="result-section">
              <h2 class="section-title">Artists</h2>
              <div class="artists-grid">
                @for (artist of searchResults()!.artists; track artist) {
                  <article class="artist-card">
                    <div class="artist-avatar">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <div class="artist-info">
                      <h3 class="artist-name">{{ artist.name }}</h3>
                      <p class="artist-genre">{{ artist.genre }}</p>
                    </div>
                  </article>
                }
              </div>
            </div>
          }

          <!-- Albums -->
          @if (searchResults()!.albums.length > 0) {
            <div class="result-section">
              <h2 class="section-title">Albums</h2>
              <div class="albums-grid">
                @for (album of searchResults()!.albums; track album) {
                  <article class="album-card">
                    <div class="album-cover">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-5.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z"/>
                      </svg>
                    </div>
                    <div class="album-info">
                      <h3 class="album-name">{{ album.name }}</h3>
                      <p class="album-artist">{{ album.artist }}</p>
                      <p class="album-year">{{ album.releaseYear }}</p>
                    </div>
                  </article>
                }
              </div>
            </div>
          }

          <!-- Playlists -->
          @if (searchResults()!.playlists.length > 0) {
            <div class="result-section">
              <h2 class="section-title">Playlists</h2>
              <div class="playlists-grid">
                @for (playlist of searchResults()!.playlists; track playlist) {
                  <article class="playlist-card">
                    <div class="playlist-cover">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
                      </svg>
                    </div>
                    <div class="playlist-info">
                      <h3 class="playlist-name">{{ playlist.name }}</h3>
                      <p class="playlist-description">{{ playlist.description }}</p>
                      <p class="playlist-tracks">{{ playlist.totalTracks }} tracks</p>
                    </div>
                  </article>
                }
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="no-results">
          <svg class="no-results-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <p class="no-results-text">No results found</p>
        </div>
      }
    </section>
  `,
  styles: [`
    .search-results-container {
      padding: 2rem;
      background: #0a0a0a;
      min-height: 100vh;
    }

    .back-button-container {
      max-width: 1400px;
      margin: 0 auto 2rem auto;
    }

    .back-button {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: linear-gradient(135deg, #cc0000 0%, #ff0000 100%);
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(204, 0, 0, 0.3);
    }

    .back-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(204, 0, 0, 0.4);
    }

    .back-button svg {
      width: 24px;
      height: 24px;
    }

    .results-wrapper {
      max-width: 1400px;
      margin: 0 auto;
    }

    .result-section {
      margin-bottom: 3rem;
    }

    .section-title {
      font-size: 1.75rem;
      font-weight: 700;
      color: white;
      margin-bottom: 1.5rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #cc0000;
    }

    .tracks-grid, .artists-grid, .albums-grid, .playlists-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .track-card, .artist-card, .album-card, .playlist-card {
      background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
      border-radius: 12px;
      padding: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 1px solid transparent;
    }

    .track-card:hover, .artist-card:hover, .album-card:hover, .playlist-card:hover {
      border-color: #cc0000;
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(204, 0, 0, 0.3);
    }

    .track-card {
      display: flex;
      gap: 1rem;
    }

    .track-image {
      width: 80px;
      height: 80px;
      border-radius: 8px;
      object-fit: cover;
    }

    .track-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .track-name {
      font-size: 1rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.25rem 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .track-artist, .track-album {
      font-size: 0.875rem;
      color: #999;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .artist-card {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .artist-avatar {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: linear-gradient(135deg, #cc0000 0%, #ff0000 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .artist-avatar svg {
      width: 32px;
      height: 32px;
      color: white;
    }

    .artist-info {
      flex: 1;
    }

    .artist-name {
      font-size: 1.125rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.25rem 0;
    }

    .artist-genre {
      font-size: 0.875rem;
      color: #999;
      margin: 0;
    }

    .album-card, .playlist-card {
      text-align: center;
    }

    .album-cover, .playlist-cover {
      width: 100%;
      aspect-ratio: 1;
      border-radius: 8px;
      background: linear-gradient(135deg, #3a3a3a 0%, #2a2a2a 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1rem;
    }

    .album-cover svg, .playlist-cover svg {
      width: 64px;
      height: 64px;
      color: #666;
    }

    .album-name, .playlist-name {
      font-size: 1rem;
      font-weight: 600;
      color: white;
      margin: 0 0 0.5rem 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .album-artist, .album-year, .playlist-description, .playlist-tracks {
      font-size: 0.875rem;
      color: #999;
      margin: 0.25rem 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .no-results {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 2rem;
      text-align: center;
    }

    .no-results-icon {
      width: 96px;
      height: 96px;
      color: #333;
      margin-bottom: 1rem;
    }

    .no-results-text {
      font-size: 1.25rem;
      color: #666;
      margin: 0;
    }

    @media (max-width: 768px) {
      .search-results-container {
        padding: 1rem;
      }

      .tracks-grid, .artists-grid, .albums-grid, .playlists-grid {
        grid-template-columns: 1fr;
      }

      .section-title {
        font-size: 1.5rem;
      }
    }
  `]
})
export class SearchResultsComponent {
  searchResults = input<SearchResult | null>(null);
  onTrackClick = output<number>();
  onBackToHome = output<void>();
}

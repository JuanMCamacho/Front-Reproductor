import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './presentation/components/header/header.component';
import { PlayerComponent } from './presentation/components/player/player.component';
import { PlaylistComponent } from './presentation/components/playlist/playlist.component';
import { SearchResultsComponent } from './presentation/components/search-results/search-results.component';
import { SearchResult } from './core/domain/entities/search-result.entity';

import { SearchTracksUseCase } from './core/application/use-cases/search-tracks.use-case';
import { GetDefaultPlaylistUseCase } from './core/application/use-cases/get-default-playlist.use-case';
import { SelectTrackUseCase } from './core/application/use-cases/select-track.use-case';
import { PlayTrackUseCase } from './core/application/use-cases/play-track.use-case';
import { NextTrackUseCase } from './core/application/use-cases/next-track.use-case';
import { PreviousTrackUseCase } from './core/application/use-cases/previous-track.use-case';
import { IMusicRepository, MUSIC_REPOSITORY } from './core/domain/repositories/music.repository';

import { PlayerStateService } from './core/application/state/player-state.service';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, PlayerComponent, PlaylistComponent, SearchResultsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly getDefaultPlaylistUseCase = inject(GetDefaultPlaylistUseCase);
  private readonly searchTracksUseCase = inject(SearchTracksUseCase);
  private readonly selectTrackUseCase = inject(SelectTrackUseCase);
  private readonly playTrackUseCase = inject(PlayTrackUseCase);
  private readonly nextTrackUseCase = inject(NextTrackUseCase);
  private readonly previousTrackUseCase = inject(PreviousTrackUseCase);
  
  protected readonly playerState = inject(PlayerStateService);

  protected searchResults = signal<SearchResult | null>(null);
  protected isSearching = signal(false);
  protected isLoading = signal(true);
  protected hasError = signal(false);

  constructor(@Inject(MUSIC_REPOSITORY) private musicRepository: IMusicRepository) {}

  async ngOnInit(): Promise<void> {
    try {
      this.isLoading.set(true);
      await this.loadDefaultPlaylist();
      this.hasError.set(false);
    } catch (error) {
      console.error('Error al cargar la playlist:', error);
      this.hasError.set(true);
    } finally {
      this.isLoading.set(false);
    }
  }

  private async loadDefaultPlaylist(): Promise<void> {
    await this.getDefaultPlaylistUseCase.execute();
  }

  async handleSearch(query: string): Promise<void> {
    if (!query || query.trim() === '') {
      this.isSearching.set(false);
      this.searchResults.set(null);
      return;
    }

    this.isSearching.set(true);
    const results = await this.musicRepository.search(query.trim());
    this.searchResults.set(results);
    
    if (results.tracks.length > 0) {
      await this.searchTracksUseCase.execute(query);
    }
  }

  handleSearchTrackClick(index: number): void {
    this.selectTrackUseCase.execute(index);
    this.isSearching.set(false);
    this.searchResults.set(null);
  }

  handleBackToHome(): void {
    this.isSearching.set(false);
    this.searchResults.set(null);
  }

  handleTrackSelect(index: number): void {
    this.selectTrackUseCase.execute(index);
  }

  handleNext(): void {
    this.nextTrackUseCase.execute();
  }

  handlePrevious(): void {
    this.previousTrackUseCase.execute();
  }

  handleTrackEnd(): void {
    this.handleNext();
  }
}

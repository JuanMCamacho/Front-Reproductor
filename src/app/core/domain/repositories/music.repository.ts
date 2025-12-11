import { Track } from '../entities/track.entity';
import { SearchResult } from '../entities/search-result.entity';

export interface IMusicRepository {
  searchTracks(query: string): Promise<Track[]>;

  search(query: string): Promise<SearchResult>;

  getDefaultPlaylist(): Promise<Track[]>;

  getPopularTracks(): Promise<Track[]>;
}

export const MUSIC_REPOSITORY = 'MUSIC_REPOSITORY';

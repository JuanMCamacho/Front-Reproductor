import { Track } from '../../../../core/domain/entities/track.entity';
import { SpotifyTrackDTO } from '../dtos/spotify.dto';

export class SpotifyMapper {
  static toDomain(dto: SpotifyTrackDTO): Track {
    return new Track(
      dto.id,
      dto.name,
      this.mapArtists(dto.artists),
      dto.album.name,
      dto.duration_ms,
      this.mapAlbumImage(dto.album.images),
      dto.preview_url ?? undefined,
      dto.external_urls.spotify
    );
  }

  static toDomainArray(dtos: SpotifyTrackDTO[]): Track[] {
    return dtos.map(dto => this.toDomain(dto));
  }

  private static mapArtists(artists: { name: string }[]): string {
    return artists.map(a => a.name).join(', ');
  }

  private static mapAlbumImage(images: { url: string }[]): string {
    return images[0]?.url || '';
  }
}

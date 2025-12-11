import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { MUSIC_REPOSITORY } from './core/domain/repositories/music.repository';
import { SpotifyMusicRepository } from './infrastructure/adapters/spotify/spotify-music.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    {
      provide: MUSIC_REPOSITORY,
      useClass: SpotifyMusicRepository
    }
  ]
};

// src/app/app.config.ts
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { routes } from './app.routes';
import { ApiModule, Configuration } from './core/';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    importProvidersFrom(
      ApiModule.forRoot(
        () =>
          new Configuration({
            basePath: 'http://localhost:5001', // your API URL
          }),
      ),
    ),
  ],
};

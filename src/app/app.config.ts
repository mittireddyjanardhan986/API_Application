import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { userinterceptorInterceptor } from './interceptors/userinterceptor-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([userinterceptorInterceptor]),withFetch()),
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
  ]
};

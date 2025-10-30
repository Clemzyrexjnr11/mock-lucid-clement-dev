import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { AuthEffects } from './store/auth/auth.effects';
import { AuthReducer } from './store/auth/auth.reducer';
import { authEffects, authReducer } from './store/app.state';
import { errorInterceptor } from './modules/core/interceptors/error.interceptor';
import { tokenInterceptor } from './modules/core/interceptors/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideStore(authReducer), provideEffects(authEffects), provideHttpClient(withInterceptors([tokenInterceptor, errorInterceptor]))]
};

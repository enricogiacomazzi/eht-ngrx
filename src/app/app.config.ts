import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import {provideStore, provideState} from '@ngrx/store';
import {provideStoreDevtools} from '@ngrx/store-devtools'

import { routes } from './app.routes';
import { counterFeature } from './state/counter/counter.reducer';
import { todosFeature } from './state/todos/todos.state';
import { provideEffects } from '@ngrx/effects';
import { TodoEffects } from './state/todos/todo.effects';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore(),
    provideState(counterFeature),
    provideState(todosFeature),
    provideState('users', {}),
    provideState('posts', {}),
    provideEffects([TodoEffects]),
    provideStoreDevtools()
  ]
};

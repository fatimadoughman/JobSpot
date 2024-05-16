import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { CoreModule } from './core.module';
import { initializeApp } from 'firebase/app';
import { provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getDatabase, provideDatabase } from '@angular/fire/database';
import { getFunctions, provideFunctions } from '@angular/fire/functions';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { getRemoteConfig, provideRemoteConfig } from '@angular/fire/remote-config';

export const appConfig: ApplicationConfig = {
    providers: [
      provideRouter(routes),
      provideAnimations(),
      importProvidersFrom(BrowserAnimationsModule, CoreModule),
      provideFirebaseApp(() =>
        initializeApp({
          "apiKey": "AIzaSyC8YUvgXJzT-ZZyqqojHQX8leXs1KBHRLM",
          "authDomain": "jobspot-ca3ef.firebaseapp.com",
          "projectId": "jobspot-ca3ef",
         "storageBucket": "jobspot-ca3ef.appspot.com",
          "messagingSenderId": "957798683367",
          "appId": "1:957798683367:web:bb11ae288393de09be0842",
          "measurementId": "G-EWR481ZR5L"
        })
      ),
      provideFirestore(() => getFirestore()),
      provideDatabase(() => getDatabase()),
      provideFunctions(() => getFunctions()),
      provideStorage(() => getStorage()),
      provideRemoteConfig(() => getRemoteConfig())
    ]
};

import { APP_INITIALIZER, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Actions } from '@ngneat/effects-ng';
import { devTools } from '@ngneat/elf-devtools';
import { provideFirebaseApp, getApp, initializeApp } from '@angular/fire/app';
import { getFirestore } from '@angular/fire/firestore';
import { provideFirestore } from '@angular/fire/firestore';
import { LocationJobSeekerFormGroupService } from './pages/job-seeker/components/questions-job-seeker/form-groups/location-job-seeker-form-group.service';


export function initElfDevTools(actions: Actions) {
  return () => {
    devTools({
      name: 'JobSpot',
      actionsDispatcher: actions,
    });
  };
}
export const environment = {
 firebaseConfig :{

  apiKey: "AIzaSyC8YUvgXJzT-ZZyqqojHQX8leXs1KBHRLM",
  authDomain: "jobspot-ca3ef.firebaseapp.com",
  projectId: "jobspot-ca3ef",
  storageBucket: "jobspot-ca3ef.appspot.com",
  messagingSenderId: "957798683367",
  appId: "1:957798683367:web:bb11ae288393de09be0842",
  measurementId: "G-EWR481ZR5L"
}
}
@NgModule({
  declarations: [],
  imports: [CommonModule],
  providers: [
    provideFirebaseApp(() => initializeApp(environment.firebaseConfig)),
    provideFirestore(() => getFirestore()),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: initElfDevTools,
      deps: [Actions],
    },
    LocationJobSeekerFormGroupService // Provide after Firebase initialization
  ]
})
export class CoreModule { }

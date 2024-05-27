import { APP_INITIALIZER, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Actions } from '@ngneat/effects-ng';
import { devTools } from '@ngneat/elf-devtools';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { getFirestore } from '@angular/fire/firestore';
import { provideFirestore } from '@angular/fire/firestore';
import { LocationJobSeekerFormGroupService } from './pages/job-seeker/components/questions-job-seeker/form-groups/location-job-seeker-form-group.service';
import { AuthService } from './authentication/services/auth.service';
import { UserRoleService } from './authentication/services/user-role.service';
import { MatDialogModule} from '@angular/material/dialog';


export function initElfDevTools(actions: Actions) {
  return () => {
    devTools({
      name: 'JobSpot',
      actionsDispatcher: actions,
    });
  };
}
export function initializeAuth(authService: AuthService) {
  return async () => {
    await authService.checkAuthOnInit();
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
}}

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
    AuthService,
    UserRoleService,
    LocationJobSeekerFormGroupService,MatDialogModule,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAuth,
      deps: [AuthService],
      multi: true
    }

  ]
})
export class CoreModule { }

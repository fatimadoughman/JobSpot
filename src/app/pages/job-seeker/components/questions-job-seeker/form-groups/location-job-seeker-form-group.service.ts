import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { LocationJobSeeker } from '../models/questions-job-seeker';
import { doc, getFirestore, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LocationJobSeekerFormGroupService {

  constructor(public fb: FormBuilder,private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            city: new FormControl(null, [Validators.required]),
            postalCode: new FormControl(null, [Validators.min(0)]),
            likeRemote: new FormControl('Yes'),
        });
    }

    getValueFromFormGroup(fg: FormGroup): LocationJobSeeker {
        return {
            city: fg.controls.city.value,
            postalCode: fg.controls.postalCode.value,
            likeRemote: fg.controls.likeRemote.value,
        };
    }

    async addFormDataToFirestore(userData: any) {
      try {
          const db = getFirestore();
          const userId= this.authservice.getUserId();
          const userDocRef = doc(db, "Users", userId);
          const questionsData = {
              questions: {
                  "location-jobseeker": { ...userData }
              }
          };
          await setDoc(userDocRef, questionsData, { merge: true });
      }  catch (error) {
          console.error('Error adding user data to Firestore:', error);
          throw error;
      }
    }

}


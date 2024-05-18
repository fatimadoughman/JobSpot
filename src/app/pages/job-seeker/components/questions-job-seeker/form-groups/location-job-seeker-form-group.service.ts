import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { LocationJobSeeker } from '../models/questions-job-seeker';
import { addDoc, collection, doc, getDoc, getFirestore, setDoc, updateDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LocationJobSeekerFormGroupService {

  constructor(public fb: FormBuilder,private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            city: new FormControl(null, [Validators.required]),
            postalCode: new FormControl(null),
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
          const userId= this.authservice.getDocId();
          const userDocRef = doc(db, "Users", userId);
          console.log(userDocRef)
          const questionsData = {
              questions: {
                  "location-jobseeker": { ...userData }
              }
          };
          await setDoc(userDocRef, questionsData, { merge: true });
          console.log('User data added to Firestore successfully');
      }  catch (error) {
          console.error('Error adding user data to Firestore:', error);
          throw error;
      }
    }


}


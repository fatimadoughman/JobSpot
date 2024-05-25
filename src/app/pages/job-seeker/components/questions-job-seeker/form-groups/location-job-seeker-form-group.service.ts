import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { LocationJobSeeker } from '../models/questions-job-seeker';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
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

    async addFormDataToFirestore(locationData: any) {
      const db = getFirestore();
      const userId = this.authservice.getDocId();
      const userDocRef = doc(db, 'Users', userId);
      const userDocSnapshot = await getDoc(userDocRef);

      if (userDocSnapshot.exists()) {
        const existingUserData = userDocSnapshot.data();
        const updatedUserData = {
          ...existingUserData,
          question: {
            ...(existingUserData.question || {}),
            location: locationData
          }
        };
        await setDoc(userDocRef, updatedUserData);
      }
    }



}

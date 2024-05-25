import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { DesiredJob } from '../models/questions-job-seeker';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class DesiredJobFormGroupService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobTitle: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): DesiredJob {
        return {
            jobTitle: fg.controls.jobTitle.value,
        }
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
            desiredjob: locationData
          }
        };
        await setDoc(userDocRef, updatedUserData);
      }
    }


}

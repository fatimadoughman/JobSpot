import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MinimumPay } from '../models/questions-job-seeker';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class MinimumPayFormGroupService {

  constructor(public fb: FormBuilder,private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            pay: new FormControl(null, [Validators.required, Validators.min(0)]),
            payUnit: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): MinimumPay {
        return {
            pay: fg.controls.pay.value,
            payUnit: fg.controls.payUnit.value,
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
            minimumpay: locationData
          }
        };
        await setDoc(userDocRef, updatedUserData);
      }
    }

}

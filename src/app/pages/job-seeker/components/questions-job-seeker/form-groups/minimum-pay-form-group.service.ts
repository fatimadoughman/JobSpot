import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MinimumPay } from '../models/questions-job-seeker';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class MinimumPayFormGroupService {

  constructor(public fb: FormBuilder,private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            pay: new FormControl(null, [Validators.required]),
            payUnit: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): MinimumPay {
        return {
            pay: fg.controls.pay.value,
            payUnit: fg.controls.payUnit.value,
        };
    }


    async addFormDataToFirestore(userData: any) {
      try {
          const db = getFirestore();
          const userId= this.authservice.getUserId();
          const userDocRef = doc(db, "jobspot", userId);
          const questionsData = {
              questions: {
                  "minimum-pay": { ...userData }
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

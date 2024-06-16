import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { MinimumPayment } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class MinumimpaymentService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }
  getFormGroup(): FormGroup {
    return new FormGroup({
      base: new FormControl(null,[Validators.required, Validators.min(0)]),
      period: new FormControl(null,[Validators.required]),

    });
  }

  getValueFromFormGroup(fg: FormGroup):MinimumPayment{
    return {
     base: fg.controls.base.value,
     period: fg.controls.period.value,
    };
  }

  async addFormDataToFirestore(minPayData: any) {
    const db = getFirestore();
    const userId = this.authservice.getDocId();
    const userDocRef = doc(db, 'Users', userId);
    const userDocSnapshot = await getDoc(userDocRef);
  
    if (userDocSnapshot.exists()) {
      const existingUserData = userDocSnapshot.data();
      const updatedUserData = {
        ...existingUserData,
        profile: {
          ...(existingUserData.profile || {}),
          jobPreferences: {
            ...(existingUserData.profile?.jobPreferences || {}),
            minPay: minPayData
          }
        }
      };
      await setDoc(userDocRef, updatedUserData);
    }
  }
  
}

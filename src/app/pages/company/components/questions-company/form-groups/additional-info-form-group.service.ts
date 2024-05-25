import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { AdditionalInfo } from '../models/questions-company';
import { AuthService } from '@root/authentication/services/auth.service';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

@Injectable({
    providedIn: 'root',
})
export class AdditionalInfoFormGroupService {

    constructor(public fb: FormBuilder, private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            companySize: new FormControl(null, [Validators.required, Validators.min(0)]),
            website: new FormControl(null),
            description: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): AdditionalInfo {
        return {
            companySize: fg.controls.companySize.value,
            website: fg.controls.website.value,
            description: fg.controls.description.value,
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
            additionalinfo: locationData
          }
        };
        await setDoc(userDocRef, updatedUserData);
      }
    }
}

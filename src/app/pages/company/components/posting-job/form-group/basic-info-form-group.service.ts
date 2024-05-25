import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { BasicInfo } from '../models/posting-job-model';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class BasicInfoFormGroupService {

  constructor(public fb: FormBuilder,private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobtitle: new FormControl(null, [Validators.required,Validators.minLength(3)]),
            schedule: new FormControl(null, [Validators.required]),
            nbofposition: new FormControl(null, [Validators.required,Validators.min(0)]),
            periodofexp: new FormControl(null, [Validators.required]),
        } );
    }

    getValueFromFormGroup(fg: FormGroup): BasicInfo {
        return {
            jobtitle: fg.controls.companyName.value,
            schedule: fg.controls.schedule.value,
            nbofposition: fg.controls.nbofposition.value,
            periodofexp: fg.controls.periodofexp.value,
        };
    }
    async addFormDataToFirestore(locationData: any) {
      try {
        const db = getFirestore();
        const userId = this.authservice.getDocIdposting();
        const userDocRef = doc(db, 'postingjob', userId);
        const userDocSnapshot = await getDoc(userDocRef);

        if (userDocSnapshot.exists()) {
          const existingUserData = userDocSnapshot.data();
          const updatedUserData = {
            ...existingUserData,
            payandbenefits: locationData
          };
          await setDoc(userDocRef, updatedUserData);
          console.log("Data updated successfully in postingjob document.");
        } else {
          console.log("Document does not exist in the postingjob collection.");
        }
      } catch (error) {
        console.error("Error adding data to postingjob document:", error);
      }
    }




}



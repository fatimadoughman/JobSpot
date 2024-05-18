import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { BasicInfo } from '../models/posting-job-model';
import { getFirestore, doc, setDoc, getDoc, addDoc, collection } from 'firebase/firestore';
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

    async postingJob(userData: any) {
      try {
        const db = getFirestore();
        const userId = this.authservice.getUserId();
        console.log(userId)
        if (!userId) {
          throw new Error("User ID not available");
        }
        const jobspotCollection = collection(db, "postingjob");
        const docRef = await addDoc(jobspotCollection, { [userId]: userData });
        console.log('User data added to Firestore successfully');
        return docRef.id; // Return the document ID if needed
      } catch (error) {
        console.error('Error adding user data to Firestore:', error);
        throw error; // Re-throw the error to handle it in the caller function
      }
    }

}



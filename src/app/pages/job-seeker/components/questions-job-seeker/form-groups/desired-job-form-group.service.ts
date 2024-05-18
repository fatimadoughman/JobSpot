import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { DesiredJob } from '../models/questions-job-seeker';
import { doc, getFirestore, setDoc } from 'firebase/firestore';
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

    async addFormDataToFirestore(userData: any) {
        try {
            const db = getFirestore();
            const userId= this.authservice.getUserId();
            const userDocRef = doc(db, "Users", userId);
            const questionsData = {
                questions: {
                    "desired-job": { ...userData }
                }
            };
            await setDoc(userDocRef, questionsData, { merge: true });
        }  catch (error) {
            console.error('Error adding user data to Firestore:', error);
            throw error;
        }
      }
   
}

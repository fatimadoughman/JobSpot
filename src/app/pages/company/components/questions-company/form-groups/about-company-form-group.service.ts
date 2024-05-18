import { Injectable } from '@angular/core';
import { AboutCompany } from '../models/questions-company';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class AboutCompanyFormGroupService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            companyName: new FormControl(null, [Validators.required]),
            yearFounded: new FormControl(null, [Validators.min(0)]),
            jobDomain: new FormControl(null, [Validators.required]),
            jobLocation: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): AboutCompany {
        return {
            companyName: fg.controls.companyName.value,
            yearFounded: fg.controls.yearFounded.value,
            jobDomain: fg.controls.jobDomain.value,
            jobLocation: fg.controls.jobLocation.value,
        };
    }

    async addFormDataToFirestore(userData: any) {
        try {
            const db = getFirestore();
            const userId= this.authservice.getUserId();
            const userDocRef = doc(db, "Users", userId);
            const questionsData = {
                questions: {
                    "about-company": { ...userData }
                }
            };
            await setDoc(userDocRef, questionsData, { merge: true });
        }  catch (error) {
            console.error('Error adding user data to Firestore:', error);
            throw error;
        }
      }

}

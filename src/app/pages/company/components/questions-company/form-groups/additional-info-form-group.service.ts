import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { AdditionalInfo } from '../models/questions-company';
import { AuthService } from '@root/authentication/services/auth.service';
import { doc, getFirestore, setDoc } from 'firebase/firestore';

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

    async addFormDataToFirestore(userData: any) {
        try {
            const db = getFirestore();
            const userId= this.authservice.getUserId();
            const userDocRef = doc(db, "Users", userId);
            const questionsData = {
                questions: {
                    "additional-info": { ...userData }
                }
            };
            await setDoc(userDocRef, questionsData, { merge: true });
        }  catch (error) {
            console.error('Error adding user data to Firestore:', error);
            throw error;
        }
      }
}
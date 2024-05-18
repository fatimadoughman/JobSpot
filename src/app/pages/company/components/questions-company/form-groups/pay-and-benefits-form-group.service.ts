import { Injectable } from '@angular/core';
import { PayAndBenefits } from '../models/questions-company';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class PayAndBenefitsFormGroupService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            minPay: new FormControl(null, [Validators.required, Validators.min(0)]),
            paymentUnit: new FormControl(null, [Validators.required]),
            benefits: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): PayAndBenefits {
        return {
            minPay: fg.controls.minPay.value,
            paymentUnit: fg.controls.paymentUnit.value,
            benefits: fg.controls.benefits.value,
        };
    }

    async addFormDataToFirestore(userData: any) {
        try {
            const db = getFirestore();
            const userId= this.authservice.getUserId();
            const userDocRef = doc(db, "Users", userId);
            const questionsData = {
                questions: {
                    "pay-and-benefits": { ...userData }
                }
            };
            await setDoc(userDocRef, questionsData, { merge: true });
        }  catch (error) {
            console.error('Error adding user data to Firestore:', error);
            throw error;
        }
      }
}

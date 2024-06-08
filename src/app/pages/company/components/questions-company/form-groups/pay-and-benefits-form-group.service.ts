import { Injectable } from '@angular/core';
import { PayAndBenefits } from '../models/questions-company';
import { FormBuilder, FormGroup,  Validators, FormArray } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class PayAndBenefitsFormGroupService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }

  getFormGroup(): FormGroup {
    const form = this.fb.group({
        minPay: [null, [Validators.required, Validators.min(0)]],
        paymentUnit: [null, [Validators.required]],
        benefits: this.fb.array([])
    });
    // Add form controls dynamically for each benefit
    const benefitsFormArray = form.get('benefits') as FormArray;
    const benefitOptions = [
      { label: 'Health insurance', value: 'Health insurance' },
      { label: 'Team summits', value: 'Team summits' },
      { label: 'Commuter benefits', value: 'Commuter benefits' },
      { label: 'Performance bonus', value: 'Performance bonus' }
    ];
    benefitOptions.forEach((benefitOptions) => {
      benefitsFormArray.push(this.fb.control(benefitOptions.value)); // Initially set all checkboxes as false
    });
    return form;
}

getValueFromFormGroup(fg: FormGroup): PayAndBenefits {
    return {
        minPay: fg.controls.minPay.value,
        paymentUnit: fg.controls.paymentUnit.value,
        benefits: fg.controls.benefits.value,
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
        payandbenefits: locationData
      }
    };
    await setDoc(userDocRef, updatedUserData);
  }
}
}

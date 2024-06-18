import { Injectable } from '@angular/core';
import { PayAndBenefits } from '../models/questions-company';
import { FormBuilder, FormControl, FormGroup,  Validators, } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class PayAndBenefitsFormGroupService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }

  getFormGroup(): FormGroup {
    return new FormGroup({
      minPay: new FormControl(null, [Validators.required, Validators.min(0)]),
      paymentUnit: new FormControl(null, [Validators.required]),
      healthInsurance: new FormControl(null),
      teamSummits: new FormControl(null),
      commuterBenefits: new FormControl(null),
      performanceBonus: new FormControl(null),
    });
}

getValueFromFormGroup(fg: FormGroup): PayAndBenefits {
    return {
        minPay: fg.controls.minPay.value,
        paymentUnit: fg.controls.paymentUnit.value,
        healthInsurance: fg.controls.healthInsurance.value,
        teamSummits: fg.controls.teamSummits.value,
        commuterBenefits: fg.controls.commuterBenefits.value,
        performanceBonus: fg.controls.performanceBonus.value,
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

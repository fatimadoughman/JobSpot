import { Injectable } from '@angular/core';
import { PayAndBenefits } from '../models/questions-company';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class PayAndBenefitsFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            minPay: new FormControl(null, [Validators.required]),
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
}

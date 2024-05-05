import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Compensation } from '../models/posting-job-model';



@Injectable({
  providedIn: 'root'
})
export class CompensationFormGroupService {
  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
             typeofpay: new FormControl(null, [Validators.required]),
             min: new FormControl(null, [Validators.required]),
             max: new FormControl(null, [Validators.required]),
             rate: new FormControl(null, [Validators.required]),
             single: new FormControl(null, [Validators.required]),

        });
    }

    getValueFromFormGroup(fg: FormGroup): Compensation {
        return {
            typeofpay: fg.controls.typeofpay.value,
            min: fg.controls.typeofpay.value,
            max: fg.controls.typeofpay.value,
            rate: fg.controls.typeofpay.value,
            single:fg.controls.single.value,

}
    }}

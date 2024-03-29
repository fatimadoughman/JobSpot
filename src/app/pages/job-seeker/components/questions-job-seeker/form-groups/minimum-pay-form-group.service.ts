import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { MinimumPay } from '../models/questions-job-seeker';

@Injectable({
  providedIn: 'root'
})
export class MinimumPayFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            pay: new FormControl(null, [Validators.required]),
            payUnit: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): MinimumPay {
        return {
            pay: fg.controls.pay.value,
            payUnit: fg.controls.payUnit.value,
        };
    }
}

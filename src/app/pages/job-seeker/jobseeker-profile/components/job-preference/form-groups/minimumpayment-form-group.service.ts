import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MinimumPayment } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';


@Injectable({
  providedIn: 'root'
})
export class MinumimpaymentService {

  constructor(public fb: FormBuilder) { }
  getFormGroup(): FormGroup {
    return new FormGroup({
      base: new FormControl(null,[Validators.required]),
      period: new FormControl(null,[Validators.required]),

    });
  }

  getValueFromFormGroup(fg: FormGroup):MinimumPayment{
    return {
     base: fg.controls.base.value,
     period: fg.controls.period.value,
    };
  }
}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { BasicInfo } from '../models/posting-job-model';

@Injectable({
  providedIn: 'root'
})
export class BasicInfoFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobtitle: new FormControl(null, [Validators.required]),
            schedule: new FormControl(null, [Validators.required]),
            nbofposition: new FormControl(null, [Validators.required]),
            periodofexp: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): BasicInfo {
        return {
            jobtitle: fg.controls.companyName.value,
            schedule: fg.controls.schedule.value,
            nbofposition: fg.controls.nbofposition.value,
            periodofexp: fg.controls.periodofexp.value,
        };
    }

}

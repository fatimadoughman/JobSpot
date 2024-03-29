import { Injectable } from '@angular/core';
import { AboutCompany } from '../models/questions-company';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class AboutCompanyFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            companyName: new FormControl(null, [Validators.required]),
            yearFounded: new FormControl(null),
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

}

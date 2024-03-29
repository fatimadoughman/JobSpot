import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { AdditionalInfo } from '../models/questions-company';

@Injectable({
    providedIn: 'root',
})
export class AdditionalInfoFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            companySize: new FormControl(null, [Validators.required]),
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
}
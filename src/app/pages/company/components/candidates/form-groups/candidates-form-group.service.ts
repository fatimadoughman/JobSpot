import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class CandidatesFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobTitle: new FormControl(null),
            interested: new FormControl(null),
        });

    }

    getValueFromFormGroup(fg: FormGroup) {
        return {
            jobTitle: fg.controls.jobTitle.value,
            interested: fg.controls.interested.value,
        };

    }
}

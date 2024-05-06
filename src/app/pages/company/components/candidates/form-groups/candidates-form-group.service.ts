import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Injectable } from '@angular/core';
import { Candidates } from '../models/candidates.model';

@Injectable({
    providedIn: 'root',
})
export class CandidatesFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(item: Candidates): FormGroup {
        return new FormGroup({
            id: new FormControl(null),
            name: new FormControl(null),
            email: new FormControl(null),
            skills: new FormControl(null),
            experience: new FormControl(null),
            interested: new FormControl(item?.interested || null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): Candidates {
        return {
            id: fg.controls.id.value,
            name: fg.controls.name.value,
            email: fg.controls.email.value,
            skills: fg.controls.skills.value,
            experience: fg.controls.experience.value,
            interested: fg.controls.interested.value,
        };

    }
}

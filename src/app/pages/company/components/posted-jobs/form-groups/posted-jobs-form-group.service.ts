import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class PostedJobsFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            status: new FormControl('opened'),
            filterTable: new FormControl('Open and Paused'),
        });

    }

    getValueFromFormGroup(fg: FormGroup) {
        return {
            status: fg.controls.status.value,
            filterTable: fg.controls.filterTable.value,
        };

    }
}

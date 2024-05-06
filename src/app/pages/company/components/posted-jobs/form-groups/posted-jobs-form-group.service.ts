import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Injectable } from '@angular/core';
import { PostedJobs } from '../models/posted-jobs.model';

@Injectable({
    providedIn: 'root',
})
export class PostedJobsFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(item: PostedJobs): FormGroup {
        return new FormGroup({
            id: new FormControl(null),
            JobTitle: new FormControl(null),
            JobType: new FormControl(null),
            candidates: new FormControl(null),
            expiryDate: new FormControl(null),
            status: new FormControl(item?.status || 'opened'),
            description: new FormControl(null),
            salary: new FormControl(null),
            role: new FormControl(null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): PostedJobs {
        return {
            id: fg.controls.id.value,
            JobTitle: fg.controls.JobTitle.value,
            JobType: fg.controls.JobType.value,
            candidates: fg.controls.candidates.value,
            expiryDate: fg.controls.expiryDate.value,
            status: fg.controls.status.value,
            description: fg.controls.description.value,
            salary: fg.controls.salary.value,
            role: fg.controls.role.value,
        };

    }
}

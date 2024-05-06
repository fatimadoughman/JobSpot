import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Injectable } from '@angular/core';
import { PostedJobsFormGroupService } from './posted-jobs-form-group.service';
import { PostedJobs } from '../models/posted-jobs.model';
import { FormArrayService } from '@root/shared/services/form-array.service';

@Injectable({
    providedIn: 'root',
})
export class PostedJobsParentFormGroupService {
    declare protected fg: FormGroup;

    constructor(public fb: FormBuilder,
        private postedJobsFormGroupService: PostedJobsFormGroupService,
        private formArrayService: FormArrayService,
    ) {}

    initialize(items: PostedJobs[]): void {
        this.fg = this.fb.group({
            filterTable: new FormControl('Open and Paused'),
            items: this.fb.array([])
        });
        items?.forEach((page) => {
            this.formArrayService.addItemToFormArray('items', this.fg, this.postedJobsFormGroupService.getFormGroup(page));
        });
    }

    getValue(): PostedJobs[] {
        const data: PostedJobs[] = []
        this.formArrayService.getFormArrayItems('items', this.fg).controls.forEach((item: FormGroup) => {
            data.push(this.postedJobsFormGroupService.getValueFromFormGroup(item));
        });
        return data;
    }

    getFormGroup(): FormGroup {
        return this.fg;
    }
}

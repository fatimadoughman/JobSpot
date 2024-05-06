import { CandidatesFormGroupService } from './candidates-form-group.service';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Injectable } from '@angular/core';
import { FormArrayService } from '@root/shared/services/form-array.service';
import { Candidates } from '../models/candidates.model';

@Injectable({
    providedIn: 'root',
})
export class CandidatesParentFormGroupService {
    declare protected fg: FormGroup;

    constructor(public fb: FormBuilder,
        private candidatesFormGroupService: CandidatesFormGroupService,
        private formArrayService: FormArrayService,
    ) {}

    initialize(items: Candidates[]): void {
        this.fg = this.fb.group({
            jobTitle: new FormControl('All Jobs'),
            items: this.fb.array([])
        });
        items?.forEach((page) => {
            this.formArrayService.addItemToFormArray('items', this.fg, this.candidatesFormGroupService.getFormGroup(page));
        });
    }

    getValue(): Candidates[] {
        const data: Candidates[] = []
        this.formArrayService.getFormArrayItems('items', this.fg).controls.forEach((item: FormGroup) => {
            data.push(this.candidatesFormGroupService.getValueFromFormGroup(item));
        });
        return data;
    }

    getFormGroup(): FormGroup {
        return this.fg;
    }
}

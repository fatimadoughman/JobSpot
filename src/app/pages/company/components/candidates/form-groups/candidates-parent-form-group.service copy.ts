import { CandidatesFormGroupService } from './candidates-form-group.service';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Injectable } from '@angular/core';
import { FormArrayService } from '@root/shared/services/form-array.service';
import { Candidates } from '../models/candidates.model';

@Injectable({
    providedIn: 'root',
})
export class CandidatesParentFormGroupService {
  fg: FormGroup; // Remove 'protected' keyword to avoid potential access issues

  constructor(
    private fb: FormBuilder,
    private candidatesFormGroupService: CandidatesFormGroupService, // Inject CandidatesFormGroupService
    private formArrayService: FormArrayService
  ) {}

  initialize(items: Candidates[]): void {
    this.fg = this.fb.group({
      jobTitle: new FormControl('All Jobs'),
      items: this.fb.array([]),
    });
    items?.forEach((page) => {
      // Ensure candidatesFormGroupService is properly initialized and provides the getFormGroup method
      const formGroup = this.candidatesFormGroupService.getFormGroup(page);
      this.formArrayService.addItemToFormArray('items', this.fg, formGroup);
    });
  }

  getValue(): Candidates[] {
    const data: Candidates[] = [];
    this.formArrayService
      .getFormArrayItems('items', this.fg)
      .controls.forEach((item: FormGroup) => {
        data.push(this.candidatesFormGroupService.getValueFromFormGroup(item));
      });
    return data;
  }

  getFormGroup(): FormGroup {
    return this.fg;
  }

}

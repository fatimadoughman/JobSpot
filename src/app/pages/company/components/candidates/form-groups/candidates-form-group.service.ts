import { FormBuilder, FormControl, FormGroup} from '@angular/forms';
import { Injectable } from '@angular/core';
import { Candidates } from '../models/candidates.model';

@Injectable({
  providedIn: 'root',
})
export class CandidatesFormGroupService {

  constructor(public fb: FormBuilder) { }

  getFormGroup(item: Candidates): FormGroup {
    return new FormGroup({
      id: new FormControl(item.id || null),
      fullname: new FormControl(item.fullname || null),
      email: new FormControl(item.email || null),
      jobtitle: new FormControl(item.jobtitle || null),
      prevjob: new FormControl(item.prevjob || null),
      interested: new FormControl(item.interested || null),
      phonenb: new FormControl(item.phonenb || null),
    });
  }

  getValueFromFormGroup(fg: FormGroup): Candidates {
    return {
      id: fg.controls.id.value,
      fullname: fg.controls.fullname.value,
      email: fg.controls.email.value,
      jobtitle: fg.controls.jobtitle.value,
      prevjob: fg.controls.prevjob.value,
      interested: fg.controls.interested.value,
      phonenb: fg.controls.phonenb.value,
    };
  }


  createCandidateFormGroup(candidate: Candidates): FormGroup {
    const formGroup = this.fb.group({
      id: [candidate.id || null],
      name: candidate.fullname || null,
      email: [candidate.email || null],
      jobtitle: [candidate.jobtitle || null],
      prevjob: [candidate.prevjob || null],
      interested: [candidate.interested || null], // Make sure 'interested' is included here
      phonenb: [candidate.phonenb || null],
    });

    return formGroup as FormGroup;
  }

  createCandidatesForm(candidates: Candidates[]): FormGroup {
    return this.fb.group({
      candidates: this.fb.array(candidates.map(candidate => this.createCandidateFormGroup(candidate)))
    });
  }

}

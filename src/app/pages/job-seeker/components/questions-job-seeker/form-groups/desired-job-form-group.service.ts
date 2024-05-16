import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { DesiredJob } from '../models/questions-job-seeker';

@Injectable({
  providedIn: 'root'
})
export class DesiredJobFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobTitle: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): DesiredJob {
        return {
            jobTitle: fg.controls.jobTitle.value,
        }
    }
   
}

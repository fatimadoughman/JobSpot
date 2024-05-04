import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Decsribe } from '../models/posting-job-model';

@Injectable({
  providedIn: 'root'
})
export class DescribeFormGroupService {
  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobdesc: new FormControl(null, [Validators.required]),
            rolelocation: new FormControl(null, [Validators.required]),
            skills: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): Decsribe {
        return {
           jobdescr: fg.controls.jobdescr.value,
           rolelocation: fg.controls.rolelocation.value,
           skills:fg.controls.skills.value,
        };
    }

}

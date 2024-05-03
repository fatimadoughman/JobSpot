import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Decsribe } from '../describe-job/model/describe-form-group-model';

@Injectable({
  providedIn: 'root'
})
export class DescribeFormGroupService {
  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobdesc: new FormControl(null, [Validators.required]),
            onelocation: new FormControl(null, [Validators.required]),
            multiple: new FormControl(null, [Validators.required]),
            remote: new FormControl(null, [Validators.required]),
            onroad: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): Decsribe {
        return {
           jobdescr: fg.controls.jobdescr.value,
            onelocation: fg.controls.onelocation.value,
            multiple: fg.controls.multiple.value,
            remote: fg.controls.remote.value,
            onroad: fg.controls.onroad.value,

        };
    }

}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Include } from '../models/posting-job-model';


@Injectable({
  providedIn: 'root'
})
export class IncludeFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            time: new FormControl(null, [Validators.required]),
            responsibilities: new FormControl(null, [Validators.required]),

        });
    }

    getValueFromFormGroup(fg: FormGroup): Include {
        return {
          time: fg.controls.jobdescr.value,
           responsibilities: fg.controls.responsibilities.value,

        };
    }
}

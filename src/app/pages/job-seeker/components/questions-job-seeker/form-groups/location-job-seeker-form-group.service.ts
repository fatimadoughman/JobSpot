import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { LocationJobSeeker } from '../models/questions-job-seeker';

@Injectable({
  providedIn: 'root'
})
export class LocationJobSeekerFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            city: new FormControl(null, [Validators.required]),
            postalCode: new FormControl(null),
            likeRemote: new FormControl('Yes'),
        });
    }

    getValueFromFormGroup(fg: FormGroup): LocationJobSeeker {
        return {
            city: fg.controls.city.value,
            postalCode: fg.controls.postalCode.value,
            likeRemote: fg.controls.likeRemote.value,
        };
    }
}

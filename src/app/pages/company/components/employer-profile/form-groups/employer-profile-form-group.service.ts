import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { EmployerProfile } from '../models/employer-profile.model';

@Injectable({
  providedIn: 'root'
})
export class EmployerProfileFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            profilePhoto: new FormControl(null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): EmployerProfile {
        return {
            profilePhoto: fg.controls.profilePhoto.value
        };
    }
}

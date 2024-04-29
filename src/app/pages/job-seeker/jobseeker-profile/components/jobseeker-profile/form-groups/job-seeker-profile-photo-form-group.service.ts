import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { JobSeekerProfilePhoto } from '../../../models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class JobSeekerProfilePhotoFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            profilePhoto: new FormControl(null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): JobSeekerProfilePhoto {
        return {
            profilePhoto: fg.controls.profilePhoto.value
        };
    }
}

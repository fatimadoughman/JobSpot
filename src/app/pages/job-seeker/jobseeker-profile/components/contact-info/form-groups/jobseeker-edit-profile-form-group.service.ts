import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { JobseekerEditProfile } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { exactLengthValidator } from '@root/pages/settings/form-groups/account-type-form-group.service';

@Injectable({
  providedIn: 'root'
})
export class JobseekerEditProfileFormGroupService{

constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({

    email: new FormControl(null, [Validators.required, Validators.email]),
    firstname: new FormControl(null, [Validators.required]),
    phone: new FormControl(null, [exactLengthValidator(8)]),
    lastname: new FormControl(null, [Validators.required]),
    location: new FormControl(null, [Validators.required]),
    linkedIn: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):JobseekerEditProfile{
  return {
    firstname:fg.controls.firstname.value,
    lastname:fg.controls.lastname.value,
    phone:fg.controls.phone.value,
    email: fg.controls.email.value,
    location:fg.controls.location.value,
    linkedIn:fg.controls.linkedIn.value,
  };
}

}

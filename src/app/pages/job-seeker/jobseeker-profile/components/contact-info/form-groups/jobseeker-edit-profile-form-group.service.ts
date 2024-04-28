import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { JobseekerEditProfile } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class JobseekerEditProfileFormGroupService{

constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({

    email: new FormControl(null, [Validators.required]),
    firstname: new FormControl(null, [Validators.required]),
    phone: new FormControl(null, [Validators.required]),
    lastname: new FormControl(null,),
    location: new FormControl(null),




  });
}

getValueFromFormGroup(fg: FormGroup):JobseekerEditProfile{
  return {
    email: fg.controls.email.value,
    firstname:fg.controls.fullname.value,
    phone:fg.controls.fullname.value,
    location:fg.controls.location.value,
    lastname:fg.controls.lastname.value,

  };
}

}

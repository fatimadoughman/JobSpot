import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EmployerEditProfile } from '../models/employer-profile.model';
import { exactLengthValidator } from '@root/pages/settings/form-groups/account-type-form-group.service';

@Injectable({
  providedIn: 'root'
})
export class EmployerEditProfileFormGroupService{

constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    companyName: new FormControl(null, [Validators.required]),
    website: new FormControl(null),
    linkedIn: new FormControl(null, [Validators.required]),
    phone: new FormControl(null, [exactLengthValidator(8)]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    location: new FormControl(null, [Validators.required]),
  });
}

getValueFromFormGroup(fg: FormGroup):EmployerEditProfile{
  return {
    companyName:fg.controls.companyName.value,
    website:fg.controls.website.value,
    linkedIn:fg.controls.linkedIn.value,
    phone:fg.controls.fullname.value,
    email: fg.controls.email.value,
    location:fg.controls.location.value,
  };
}

}

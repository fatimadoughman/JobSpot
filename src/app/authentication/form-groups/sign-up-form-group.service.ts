import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { SignUp } from '../models/sign-up.model';


@Injectable({
  providedIn: 'root'
})
export class SignUpFormGroupService {

  constructor(public fb: FormBuilder) { }

  getFormGroup(): FormGroup {
    return new FormGroup({
      fullName: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
    });
  }

  getValueFromFormGroup(fg: FormGroup): SignUp {
    return {
      fullName: fg.controls.fullName.value,
      email: fg.controls.email.value,
      password: fg.controls.password.value,
    };
  }

}

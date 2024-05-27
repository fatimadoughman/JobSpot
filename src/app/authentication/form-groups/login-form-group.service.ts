import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { Login } from '../models/login.model';
import { passwordLengthValidator } from '@root/shared/automatic-form-validation/validators';

@Injectable({
    providedIn: 'root',
})
export class LoginFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            email: new FormControl(null, [Validators.required, Validators.email]),
            password: new FormControl(null, [Validators.required, passwordLengthValidator(6)]),
        });

    }

    getValueFromFormGroup(fg: FormGroup): Login {
        return {
            email: fg.controls.email.value,
            password: fg.controls.password.value,
        };

    }
}

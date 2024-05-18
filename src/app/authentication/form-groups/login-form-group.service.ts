import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { Login } from '../models/login.model';

@Injectable({
    providedIn: 'root',
})
export class LoginFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            email: new FormControl(null, [Validators.required, Validators.email]),
            password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
        });

    }

    getValueFromFormGroup(fg: FormGroup): Login {
        return {
            email: fg.controls.email.value,
            password: fg.controls.password.value,
        };

    }
}

import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { OnlinePresence } from '../models/questions-company';

@Injectable({
    providedIn: 'root',
})
export class OnlinePresenceFormGroupService {

    constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            logo: new FormControl(null, [Validators.required]),
            images: new FormControl(null),
            linkedIn: new FormControl(null, [Validators.required]),
            facebook: new FormControl(null),
            others: new FormControl(null),
        });

    }

    getValueFromFormGroup(fg: FormGroup): OnlinePresence {
        return {
            logo: fg.controls.logo.value,
            images: fg.controls.images.value,
            linkedIn: fg.controls.linkedIn.value,
            facebook: fg.controls.facebook.value,
            others: fg.controls.others.value,
        };

    }
}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup,} from '@angular/forms';
import { ReadyToWork } from '@root/pages/job-seeker/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class ReadyToWorkFormGroupService {

constructor(public fb: FormBuilder) { }

getFormGroup(): FormGroup {
    return new FormGroup({
        readytowork: new FormControl('Yes'),
    });
}

getValueFromFormGroup(fg: FormGroup):ReadyToWork {
    return {
       readytowork: fg.controls.readytowork.value,
    };
}
}

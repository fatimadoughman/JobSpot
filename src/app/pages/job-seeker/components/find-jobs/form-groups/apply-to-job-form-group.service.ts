import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApplyToJob } from '../../models/apply.model';
@Injectable({
  providedIn: 'root'
})
export class ApllyToJobFormGroupService {

constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({

    email: new FormControl(null, [Validators.required]),
    fullname: new FormControl(null, [Validators.required]),
    phonenb: new FormControl(null, [Validators.required]),
    prevjob: new FormControl(null,),
    linkedin: new FormControl(null),
    facebook: new FormControl(null),
    coverletter: new FormControl(null),
    resume: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):ApplyToJob {
  return {
    email: fg.controls.email.value,
    fullname:fg.controls.fullname.value,
    phonenb:fg.controls.phonenb.value,
    prevjob:fg.controls.prevjob.value,
    linkedin:fg.controls.linkedin.value,
    facebook:fg.controls.facebook.value,
    coverletter:fg.controls.coverletter.value,
    resume: fg.controls.resume.value,
  };
}

}

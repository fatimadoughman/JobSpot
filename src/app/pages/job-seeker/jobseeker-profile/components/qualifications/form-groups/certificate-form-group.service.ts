import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Certificate } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {



constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    name: new FormControl(null,[Validators.required]),

  });
}

getValueFromFormGroup(fg: FormGroup):Certificate{
  return {
    name: fg.controls.skill.value,

  };
}
}

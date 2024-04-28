import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Recent } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class RecentFormGroupService {
  constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    jobtitle: new FormControl(null,[Validators.required]),
    company: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Recent{
  return {
   jobtitle:fg.controls.jobtitle.value,
   company:fg.controls.company.value,
  };
}


}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { JobTypes } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class JobtypesService {
constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    jobtype: new FormControl(null,[Validators.required]),

  });
}

getValueFromFormGroup(fg: FormGroup):JobTypes{
  return {
    jobtype: fg.controls.jobtype.value,

  };
}

}

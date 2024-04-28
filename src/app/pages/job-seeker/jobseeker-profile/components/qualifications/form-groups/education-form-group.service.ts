import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Education} from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class EducationFormGroupService {
  constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    level: new FormControl(null,[Validators.required]),
    field: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Education{
  return {
   level: fg.controls.level.value,
    field:fg.controls.field.value,
  };
}

}

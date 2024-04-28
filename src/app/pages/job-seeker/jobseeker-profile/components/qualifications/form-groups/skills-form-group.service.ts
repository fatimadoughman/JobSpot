import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Skills } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';


@Injectable({
  providedIn: 'root'
})
export class SkillsFormGroupService {
  constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    skill: new FormControl(null,[Validators.required]),
    year: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Skills{
  return {
   skill: fg.controls.skill.value,
    year:fg.controls.year.value,
  };
}

}

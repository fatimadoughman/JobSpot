import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Language } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';


@Injectable({
  providedIn: 'root'
})
export class LanguageFromGroupService {

constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    language: new FormControl(null,[Validators.required]),
    proficiency : new FormControl(null,[Validators.required]),
  });
}

getValueFromFormGroup(fg: FormGroup):Language{
  return {
   language: fg.controls.language.value,
   proficiency :fg.controls.proficiency.value,
  };
}
}

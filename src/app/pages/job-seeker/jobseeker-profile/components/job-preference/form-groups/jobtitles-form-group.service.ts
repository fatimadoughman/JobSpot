
import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Jobtitles } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';


@Injectable({
  providedIn: 'root'
})
export class JobtitlesService {

  constructor(public fb: FormBuilder) { }
  getFormGroup(): FormGroup {
    return new FormGroup({
      jobtitle: new FormControl(null,[Validators.required]),

    });
  }

  getValueFromFormGroup(fg: FormGroup):Jobtitles{
    return {
      jobtitle: fg.controls.jobtitle.value,
    };
  }

}

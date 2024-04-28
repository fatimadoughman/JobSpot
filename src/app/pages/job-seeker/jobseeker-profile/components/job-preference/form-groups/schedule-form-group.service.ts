import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Schedule } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {


  constructor(public fb: FormBuilder) { }
  getFormGroup(): FormGroup {
    return new FormGroup({
      days: new FormControl(null,[Validators.required]),
      shift: new FormControl(null,[Validators.required]),
      schedule: new FormControl(null,[Validators.required]),

    });
  }

  getValueFromFormGroup(fg: FormGroup):Schedule{
    return {
     days: fg.controls.days.value,
     shift: fg.controls.shift.value,
     schedule: fg.controls.schdule.value,
    };
  }

}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { resume } from '../model/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeFormGroupService {


constructor(public fb: FormBuilder) { }

getFormGroup(): FormGroup {
    return new FormGroup({
      uploadResume: new FormControl(null),

    });
}

getValueFromFormGroup(fg: FormGroup):resume {
    return {
        UploadResume: fg.controls.uploadResume.value,

    };
}

}

import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReviewJob } from '../models/posting-job-model';

@Injectable({
  providedIn: 'root'
})
export class ReviewJobFormGroupService {

  constructor() { }

  getFormGroup(): FormGroup {
    return new FormGroup({
      jobtitle: new FormControl(null, [Validators.required, Validators.minLength(3)]),
      schedule: new FormControl(null, Validators.required),
      nbofposition: new FormControl(null, Validators.required),
      periodofexp: new FormControl(null, Validators.required),
      country: new FormControl(null, Validators.required),
      language: new FormControl(null, Validators.required),
      companyname: new FormControl(null, Validators.required),
     desc: new FormControl(null, Validators.required),
     skills: new FormControl(null, Validators.required),
     paymin: new FormControl(null, Validators.required),
     paymax: new FormControl(null, Validators.required),
     paysingle: new FormControl(null, Validators.required),
     rate: new FormControl(null, Validators.required),
     jobtype: new FormControl(null, Validators.required),
     resp: new FormControl(null, Validators.required),
     rolelocation: new FormControl(null, Validators.required),
     companySize: new FormControl(null, Validators.required),
    });
  }

  getValueFromFormGroup(fg: FormGroup): ReviewJob {
    return {
      jobtitle: fg.controls.jobtitle.value,
      schedule: fg.controls.schedule.value,
      nbofposition: fg.controls.nbofposition.value,
      periodofexp: fg.controls.periodofexp.value,
      country: fg.controls.country.value,
      language: fg.controls.language.value,
      companyname: fg.controls.companyname.value,
      desc: fg.controls.desc.value,
      paymin: fg.controls.paymin.value,
      paymax: fg.controls.paymax.value,
      paysingle: fg.controls.paysingle.value,
      rate: fg.controls.rate.value,
      jobtype: fg.controls.jobtype.value,
      skills: fg.controls.skills.value,
      resp:fg.controls.resp.value,
      rolelocation: fg.controls.rolelocation.value,
      companySize: fg.controls.companySize.value,
    };
  }
}

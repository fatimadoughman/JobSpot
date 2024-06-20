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
     skill0: new FormControl(null, Validators.required),
     skill1: new FormControl(null),
     skill2: new FormControl(null),
     paymin: new FormControl(null, Validators.required),
     paymax: new FormControl(null, Validators.required),
     paysingle: new FormControl(null, Validators.required),
     rate: new FormControl(null, Validators.required),
     jobtype: new FormControl(null, Validators.required),
     resp0: new FormControl(null, Validators.required),
     resp1: new FormControl(null),
     resp2: new FormControl(null),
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
      skill0: fg.controls.skill0.value,
      skill1: fg.controls.skill1.value,
      skill2: fg.controls.skill2.value,
      resp0:fg.controls.resp0.value,
      resp1:fg.controls.resp1.value,
      resp2:fg.controls.resp2.value,
      rolelocation: fg.controls.rolelocation.value,
      companySize: fg.controls.companySize.value,
    };
  }
}

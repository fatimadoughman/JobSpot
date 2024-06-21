import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { getStorage } from 'firebase/storage';
import { Template } from '../models/template';

@Injectable({
  providedIn: 'root'
})
export class TemplateFormGroupService {

  storage = getStorage();

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            name: new FormControl(null),
            jobTitle: new FormControl(null),
            phone: new FormControl(null),
            email: new FormControl(null),
            linkedIn: new FormControl(null),
            city: new FormControl(null),
            skill1:new FormControl(null),
            skill2:new FormControl(null),
            skill3:new FormControl(null),
            language1: new FormControl(null),
            proficiency1: new FormControl(null),
            language2: new FormControl(null),
            proficiency2: new FormControl(null),
            month1: new FormControl(null),
            from1: new FormControl(null),
            to1: new FormControl(null),
            month2: new FormControl(null),
            from2: new FormControl(null),
            to2: new FormControl(null),
            jobtitle1:new FormControl(null),
            company1:new FormControl(null),
            jobtitle2:new FormControl(null),
            company2:new FormControl(null),
            level:new FormControl(null),
            field:new FormControl(null),
            objective: new FormControl(null),
            responsibilities: new FormControl(null),
            communication: new FormControl(null),
            leadership: new FormControl(null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): Template {
        return {
            name: fg.controls.name.value,
            jobTitle: fg.controls.jobTitle.value,
            phone: fg.controls.phone.value,
            email: fg.controls.email.value,
            linkedIn: fg.controls.linkedIn.value,
            city: fg.controls.city.value,
            skill1:fg.controls.skill1.value,
            skill2:fg.controls.skill2.value,
            skill3:fg.controls.skill3.value,
            language1: fg.controls.language1.value,
            proficiency1: fg.controls.proficiency1.value,
            language2: fg.controls.language2.value,
            proficiency2: fg.controls.proficiency2.value,
            month1: fg.controls.month1.value,
            from1: fg.controls.from1.value,
            to1: fg.controls.to1.value,
            month2: fg.controls.month2.value,
            from2: fg.controls.from2.value,
            to2: fg.controls.to2.value,
            jobtitle1:fg.controls.jobtitle1.value,
            company1:fg.controls.company1.value,
            jobtitle2:fg.controls.jobtitle2.value,
            company2:fg.controls.company2.value,
            level:fg.controls.level.value,
            field:fg.controls.field.value,
            objective: fg.controls.objective.value,
            responsibilities: fg.controls.responsibilities.value,
            communication: fg.controls.communication.value,
            leadership: fg.controls.leadership.value,
        };
    }

}

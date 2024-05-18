import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { SearchBox } from '../models/search-box.model';

@Injectable({
  providedIn: 'root'
})
export class SearchBoxFormGroupService {

constructor(public fb: FormBuilder) { }

getFormGroup(): FormGroup {
    return new FormGroup({
        jobTitle: new FormControl(null),
        companyname:new FormControl(null),
        location: new FormControl(null),
    });
}

getValueFromFormGroup(fg: FormGroup): SearchBox {
    return {
        jobTitle: fg.controls.jobTitle.value,
        location: fg.controls.location.value,
        companyname:fg.controls.companyname.value,
    };
}

}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AccountSettings } from '../../models/settings';

@Injectable({
  providedIn: 'root'
})
export class AccountTypeFormGroupService {

constructor(public fb: FormBuilder) { }

getFormGroup(): FormGroup {
    return new FormGroup({
        accounttype: new FormControl(null,),
        newemail: new FormControl(null,),
        currentemail: new FormControl(null,),
        currentpass: new FormControl(null,),
        newpass: new FormControl(null,),
    });
}

getValueFromFormGroup(fg: FormGroup):AccountSettings {
    return {
        accounttype: fg.controls.accounttype.value,
        newemail:fg.controls.newemail.value,
        currentemail:fg.controls.currentemail.value,
        currentpass:fg.controls.currentpass.value,
        newpass:fg.controls.newpass.value,
    };
}

}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AccountSettings } from '../models/settings';
import { getFirestore, doc, getDoc} from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class AccountTypeFormGroupService {
fg: any;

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

async getUserDataFromFirestore(collection: string, docId: string) {
  try {
    const db = getFirestore();
    const docRef = doc(db, collection, docId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.error(`No document found with ID: ${docId}`);
      return null;
    }
  } catch (error) {
    console.error('Error retrieving user data from Firestore:', error);
    return null;
  }
}




}

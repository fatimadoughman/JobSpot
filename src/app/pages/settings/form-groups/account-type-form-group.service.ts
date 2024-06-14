import { Injectable } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AccountSettings } from '../models/settings';
import { getFirestore, doc, getDoc, getDocs, collection, query, where} from 'firebase/firestore';

export function exactLengthValidator(length: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value && value.toString().length !== length) {
      return { exactLength: { requiredLength: length, actualLength: value.toString().length } };
    }
    return null;
  };
}

@Injectable({
  providedIn: 'root'
})

export class AccountTypeFormGroupService {
fg: any;

constructor(public fb: FormBuilder) { }

getFormGroup(): FormGroup {
    return new FormGroup({
        accounttype: new FormControl(null,),
        newemail: new FormControl(null,[Validators.required, Validators.email]),
        currentemail: new FormControl(null,[Validators.required, Validators.email]),
        currentpass: new FormControl(null,),
        newpass: new FormControl(null,),
        phonenb: new FormControl(null,[Validators.required,exactLengthValidator(8),Validators.required])
    });
}

getValueFromFormGroup(fg: FormGroup):AccountSettings {
    return {
        accounttype: fg.controls.accounttype.value,
        newemail:fg.controls.newemail.value,
        currentemail:fg.controls.currentemail.value,
        currentpass:fg.controls.currentpass.value,
        newpass:fg.controls.newpass.value,
        phonenb:fg.controls.phonenb.value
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



async  getapplyjob(collectionName: string): Promise<any[]> {
  try {
    const db = getFirestore();
    const userId = localStorage.getItem('userId');

    if (!userId) {
      console.error('Error: userId is not available in localStorage');
      return [];
    }

    const q = query(
      collection(db, collectionName),
      where('phonenb', '!=', null),
      where('userId', '==', userId)
    );

    const querySnapshot = await getDocs(q);

    const apply = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return apply;

  } catch (error) {
    console.error('Error retrieving posted jobs data from Firestore:', error);
    return [];
  }
}



}

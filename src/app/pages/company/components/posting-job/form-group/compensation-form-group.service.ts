import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Compensation } from '../models/posting-job-model';
import { doc, getFirestore, setDoc} from 'firebase/firestore';
import { minLessThanMaxValidator } from '@root/shared/automatic-form-validation/validators';



@Injectable({
  providedIn: 'root'
})
export class CompensationFormGroupService {
  compensationForm: FormGroup;

  constructor(public fb: FormBuilder,) { }

    getFormGroup(): FormGroup {
        this.compensationForm = new FormGroup({
             typeofpay: new FormControl(null),
             min: new FormControl(null),
             max: new FormControl(null),
             rate: new FormControl(null),
             single: new FormControl(null),
        }, { validators: minLessThanMaxValidator('min', 'max') });

    return this.compensationForm;
    }

    getValueFromFormGroup(fg: FormGroup): Compensation {
        return {
            typeofpay: fg.controls.typeofpay.value,
            min: fg.controls.typeofpay.value,
            max: fg.controls.typeofpay.value,
            rate: fg.controls.typeofpay.value,
            single:fg.controls.single.value,

}
    }
    async addFormDataToFirestore(locationData: any) {
      try {
        const db = getFirestore();
        // Retrieve the posting ID from local storage
        const postingCustomDocId = localStorage.getItem('docidnew');
        console.log(postingCustomDocId)
        // Reference the document in the "postingjob" collection using the posting ID
        const postingDocRef = doc(db, 'postingjob', postingCustomDocId);

        // Add the location data to the existing document
        await setDoc(postingDocRef, { compansation: locationData }, { merge: true });

        console.log("Data added to postingjob document with ID: ", postingCustomDocId);
      } catch (error) {
        console.error("Error adding data to postingjob document:", error);
      }
    }
  }

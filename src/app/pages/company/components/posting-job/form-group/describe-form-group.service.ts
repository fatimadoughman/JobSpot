import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Decsribe } from '../models/posting-job-model';
import { getFirestore, doc, setDoc} from "firebase/firestore";




@Injectable({
  providedIn: 'root'
})
export class DescribeFormGroupService {
  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobdesc: new FormControl(null, [Validators.required]),
            rolelocation: new FormControl(null, [Validators.required]),
            skills: new FormControl(null, [Validators.required]),
        });
    }

    getValueFromFormGroup(fg: FormGroup): Decsribe {
        return {
           jobdescr: fg.controls.jobdescr.value,
           rolelocation: fg.controls.rolelocation.value,
           skills:fg.controls.skills.value,
        };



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
      await setDoc(postingDocRef, { describe: locationData }, { merge: true });

      console.log("Data added to postingjob document with ID: ", postingCustomDocId);
    } catch (error) {
      console.error("Error adding data to postingjob document:", error);
    }
  }
}

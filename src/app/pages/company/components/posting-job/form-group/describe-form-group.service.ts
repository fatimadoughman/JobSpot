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
      skill0: new FormControl(null,[Validators.required]),
      skill1: new FormControl(null),
      skill2: new FormControl(null),
    });
  }

    getValueFromFormGroup(fg: FormGroup): Decsribe {
      return {
        jobdescr: fg.controls.jobdescr.value,
        rolelocation: fg.controls.rolelocation.value,
        skill0: fg.controls.skill0.value,
        skill1: fg.controls.skill1.value,
        skill2: fg.controls.skill2.value,
        };



  }

  async addFormDataToFirestore(locationData: any) {
    try {
      const db = getFirestore();
      const postingCustomDocId = localStorage.getItem('docidnew');
      const postingDocRef = doc(db, 'postingjob', postingCustomDocId);
      await setDoc(postingDocRef, { describe: locationData }, { merge: true });
    } catch (error) {
      console.error("Error adding data to postingjob document:", error);
    }
  }
}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Include } from '../models/posting-job-model';
import { getFirestore, doc, setDoc } from 'firebase/firestore';



@Injectable({
  providedIn: 'root'
})
export class IncludeFormGroupService {

  constructor(public fb: FormBuilder ) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            time: new FormControl(null, [Validators.required]),
            responsibilities: new FormControl(null, [Validators.required]),

        });
    }

    getValueFromFormGroup(fg: FormGroup): Include {
        return {
          time: fg.controls.jobdescr.value,
           responsibilities: fg.controls.responsibilities.value,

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
        await setDoc(postingDocRef, { include: locationData }, { merge: true });

        console.log("Data added to postingjob document with ID: ", postingCustomDocId);
      } catch (error) {
        console.error("Error adding data to postingjob document:", error);
      }
    }

}

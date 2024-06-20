import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { BasicInfo } from '../models/posting-job-model';
import { getFirestore, addDoc,collection, doc, getDoc,} from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class BasicInfoFormGroupService {

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            jobtitle: new FormControl(null, [Validators.required]),
            schedule: new FormControl(null, [Validators.required]),
            nbofposition: new FormControl(null, [Validators.required,Validators.min(0)]),
            periodofexp: new FormControl(null, [Validators.required]),
            country: new FormControl(null, [Validators.required]),
            language: new FormControl(null, [Validators.required]),
            companyname: new FormControl(null, [Validators.required]),
          })
    }

    getValueFromFormGroup(fg: FormGroup): BasicInfo {
        return {
            jobtitle: fg.controls.jobtitle.value,
            schedule: fg.controls.schedule.value,
            nbofposition: fg.controls.nbofposition.value,
            periodofexp: fg.controls.periodofexp.value,
            country: fg.controls.country.value,
            language: fg.controls.language.value,
            companyname: fg.controls.companyname.value,
        };
    }

    async addFormDataToFirestore(locationData: any) {
      try {
        const db = getFirestore();
        const postingId = localStorage.getItem('postingid');
        const userId = localStorage.getItem('userId');
        if (!postingId || !userId) {
          console.error('Posting ID or User ID not found in local storage.');
          return;
        }  const postingJobDocRef = doc(db, 'postingjob', postingId);
        const postingJobDocSnapshot = await getDoc(postingJobDocRef);
        const postingJobData = postingJobDocSnapshot.data();
        const profileUrl = postingJobData.profileUrl;
        const imageUrl = postingJobData.imageUrl;

        const docRef = await addDoc(collection(db, 'postingjob'), {
          userId: userId,
          postingid: postingId,
          profileUrl:profileUrl,
          imageUrl:imageUrl,
          ...locationData
        });
        const newDocId = docRef.id;
        localStorage.setItem('docidnew', newDocId);
        const storedDocId = localStorage.getItem('docidnew');
        if (storedDocId === newDocId) {
          console.log('New document ID successfully saved in local storage:', storedDocId);
        } else {
          console.error('Failed to save new document ID in local storage.');
        }

      } catch (error) {
        console.error("Error adding posting:", error);
      }

}




}




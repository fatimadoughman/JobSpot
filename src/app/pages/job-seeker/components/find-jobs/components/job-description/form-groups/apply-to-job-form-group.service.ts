import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApplyToJob } from '../models/apply.model';
import { getFirestore, addDoc, collection, getDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, getStorage } from 'firebase/storage';
@Injectable({
  providedIn: 'root'
})
export class ApllyToJobFormGroupService {

  storage = getStorage();
constructor(public fb: FormBuilder) { }
getFormGroup(): FormGroup {
  return new FormGroup({

    email: new FormControl(null, [Validators.required, Validators.email]),
    fullname: new FormControl(null, [Validators.required]),
    phonenb: new FormControl(null, [Validators.required, Validators.minLength(8)]),
    prevjob: new FormControl(null,),
    linkedin: new FormControl(null),
    facebook: new FormControl(null),
    coverletter: new FormControl(null),

  });
}

getValueFromFormGroup(fg: FormGroup):ApplyToJob {
  return {
    email: fg.controls.email.value,
    fullname:fg.controls.fullname.value,
    phonenb:fg.controls.phonenb.value,
    prevjob:fg.controls.prevjob.value,
    linkedin:fg.controls.linkedin.value,
    facebook:fg.controls.facebook.value,
    coverletter:fg.controls.coverletter.value,

  };
}
async addFormDataToFirestore(locationData: any,uploadedCV: File): Promise<any>{
  try {
    const db = getFirestore();
    const applyId = localStorage.getItem('applyid');
    const userId = localStorage.getItem('userId');
    console.log(userId)
    console.log(applyId)
    if (!applyId || !userId) {
      console.error('apply ID or User ID not found in local storage.');
      return;
    }
    const storageRefCV = ref(this.storage, `CV/${uploadedCV.name}`);
    await uploadBytes(storageRefCV, uploadedCV);
    const CVUrl = await getDownloadURL(storageRefCV);
    const docRef = await addDoc(collection(db, 'applyjob'), {
      userId: userId,
      applyid: applyId,CVUrl,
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
    console.error("Error adding apply:", error);
  }

}




async fetchJobDescriptionFromFirestore(uersId: string): Promise<string> {
  const db = getFirestore();
  try {
    const jobDoc = await getDoc(doc(db, 'postingjobs', uersId));
    if (jobDoc.exists()) {
      return jobDoc.data().describe?.jobdesc || '';

    } else {
      return '';
    }
  } catch (error) {
    console.error('Error fetching job description:', error);
    return '';
  }
}


}


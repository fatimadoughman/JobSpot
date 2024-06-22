import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { resume } from '../model/resume.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';


@Injectable({
  providedIn: 'root'
})
export class ResumeFormGroupService {



constructor(public fb: FormBuilder) { }

getFormGroup(): FormGroup {
    return new FormGroup({
      uploadResume: new FormControl(null),

    });
}

getValueFromFormGroup(fg: FormGroup):resume {
    return {
        UploadResume: fg.controls.uploadResume.value,

    };
}
 storage = getStorage();


async addLogoToPostingJobCollection(uploadedResume: File): Promise<string> {
  const db = getFirestore();

  const docId = localStorage.getItem('docid');
  if (!docId) {
      throw new Error('Users ID not found in localStorage');
  }
  const storageRefprofile = ref(this.storage, `CV/${uploadedResume.name}`);
  await uploadBytes(storageRefprofile, uploadedResume);
  const CVUrl = await getDownloadURL(storageRefprofile);
  const postingJobDocRef = doc(db, 'Users', docId);
  const jobData = {
      CVUrl: CVUrl,
      CVName: uploadedResume.name,
      updatedAt: new Date(),
  };
  await setDoc(postingJobDocRef, jobData, { merge: true });
  return CVUrl;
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
async getUserDataFromFirestoree(collection: string, docId: string) {
  try {
    const db = getFirestore();
    const docRef = doc(db, collection, docId);

    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const userData = docSnap.data();
      const profileUrl = userData?.CVUrl;
      console.log(profileUrl)
      return { ...userData };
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

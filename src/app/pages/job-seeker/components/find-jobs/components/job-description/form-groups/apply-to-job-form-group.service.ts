import { Injectable } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ApplyToJob } from '../models/apply.model';
import { getFirestore, addDoc, collection, getDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, getStorage } from 'firebase/storage';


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
export class ApllyToJobFormGroupService {
  storage = getStorage();

  constructor(public fb: FormBuilder) { }

  getFormGroup(): FormGroup {
    return new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
      fullname: new FormControl(null, [Validators.required]),
      phonenb: new FormControl(null, [Validators.required, exactLengthValidator(7)]),
      prevjob: new FormControl(null),
      linkedin: new FormControl(null),
      facebook: new FormControl(null),
      coverletter: new FormControl(null),
    });
  }

  getValueFromFormGroup(fg: FormGroup): ApplyToJob {
    return {
      email: fg.controls.email.value,
      fullname: fg.controls.fullname.value,
      phonenb: fg.controls.phonenb.value,
      prevjob: fg.controls.prevjob.value,
      linkedin: fg.controls.linkedin.value,
      facebook: fg.controls.facebook.value,
      coverletter: fg.controls.coverletter.value,
    };
  }

  async addFormDataToFirestore(locationData: any, uploadedCV: File, companyName: string, jobtitle: any): Promise<any> {
    try {
      const db = getFirestore();
      const applyId = localStorage.getItem('applyid');
      const userId = localStorage.getItem('userId');
      if (!applyId || !userId) {
        console.error('apply ID or User ID not found in local storage.');
        return;
      }
      const storageRefCV = ref(this.storage, `CV/${uploadedCV.name}`);
      await uploadBytes(storageRefCV, uploadedCV);
      const CVUrl = await getDownloadURL(storageRefCV);
      const docRef = await addDoc(collection(db, 'applyjob'), {
        userId: userId,
        applyid: applyId,
        CVUrl,
        companyName: companyName,
        jobtitle: jobtitle,
        ...locationData
      });
      localStorage.setItem('docidnew', docRef.id);
    } catch (error) {
      console.error("Error adding apply:", error);
    }
  }

  async fetchJobDescriptionFromFirestore(uid: string): Promise<any> {
    const db = getFirestore();
    try {
      if (!uid) {
        throw new Error('Job ID is not provided');
      }
      const jobDoc = await getDoc(doc(db, 'postingjobs', uid));
      return jobDoc.exists() ? jobDoc.data() : null;
    } catch (error) {
      console.error('Error fetching job description:', error);
      return null;
    }
  }




  private jobData: any;


  setJobData(data: any) {
    this.jobData = data;
  }

  getJobData() {
    return this.jobData;
  }
}



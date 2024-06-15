import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Certificate } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class CertificateService {



constructor(public fb: FormBuilder, private authservice:AuthService) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    certificate1: new FormControl(null),
    certificate2: new FormControl(null),
    certificate3: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Certificate{
  return {
    certificate1: fg.controls.certificate1.value,
    certificate2: fg.controls.certificate2.value,
    certificate3: fg.controls.certificate3.value,
  };
}

async addFormDataToFirestore(certificateData: any) {
  const db = getFirestore();
  const userId = this.authservice.getDocId();
  const userDocRef = doc(db, 'Users', userId);
  const userDocSnapshot = await getDoc(userDocRef);

  if (userDocSnapshot.exists()) {
    const existingUserData = userDocSnapshot.data();
    const updatedUserData = {
      ...existingUserData,
      profile: {
        ...(existingUserData.profile || {}),
        qualifications: {
          ...(existingUserData.profile?.qualifications || {}),
          certificate: certificateData
        }
      }
    };
    await setDoc(userDocRef, updatedUserData);
  }
}
}

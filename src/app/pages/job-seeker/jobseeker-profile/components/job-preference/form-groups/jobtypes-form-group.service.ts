import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { JobTypes } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class JobtypesService {
constructor(public fb: FormBuilder, private authservice:AuthService) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    fullTime: new FormControl(null),
    partTime: new FormControl(null),
    internship: new FormControl(null),
    contract: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):JobTypes{
  return {
    fullTime: fg.controls.fullTime.value,
    partTime: fg.controls.partTime.value,
    internship: fg.controls.Internship.value,
    contract: fg.controls.Contract.value,
  };
}

async addFormDataToFirestore(jobTypesData: any) {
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
        jobPreferences: {
          ...(existingUserData.profile?.jobPreferences || {}),
          jobTypes: jobTypesData
        }
      }
    };
    await setDoc(userDocRef, updatedUserData);
  }
}
}

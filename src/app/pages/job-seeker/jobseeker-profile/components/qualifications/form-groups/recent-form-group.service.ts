import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Recent } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class RecentFormGroupService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }

getFormGroup(): FormGroup {
  return new FormGroup({
    jobtitle1: new FormControl(null,[Validators.required]),
    company1: new FormControl(null,[Validators.required]),
    jobtitle2: new FormControl(null),
    company2: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Recent{
  return {
   jobtitle1:fg.controls.jobtitle1.value,
   company1:fg.controls.company1.value,
   jobtitle2:fg.controls.jobtitle2.value,
   company2:fg.controls.company2.value,
  };
}

async addFormDataToFirestore(recentData: any) {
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
          recent: recentData
        }
      }
    };
    await setDoc(userDocRef, updatedUserData);
  }
}
}


import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Jobtitles } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class JobtitlesService {

  constructor(public fb: FormBuilder, private authservice:AuthService) { }
  getFormGroup(): FormGroup {
    return new FormGroup({
      jobtitle0: new FormControl(null,[Validators.required]),
      jobtitle1: new FormControl(null),
      jobtitle2: new FormControl(null),

    });
  }

  getValueFromFormGroup(fg: FormGroup):Jobtitles{
    return {
      jobtitle0: fg.controls.jobtitle0.value,
      jobtitle1: fg.controls.jobtitle1.value,
      jobtitle2: fg.controls.jobtitle2.value,
    };
  }

  async addFormDataToFirestore(jobTitlesData: any) {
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
            jobTitles: jobTitlesData
          }
        }
      };
      await setDoc(userDocRef, updatedUserData);
    }
  }
}

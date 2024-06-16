import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Skills } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class SkillsFormGroupService {
  constructor(public fb: FormBuilder, private authservice:AuthService) { }

  getFormGroup(): FormGroup {
    return new FormGroup({
      skill1: new FormControl(null,[Validators.required]),
      skill2: new FormControl(null),
      skill3: new FormControl(null),
      year: new FormControl(null, Validators.min(0)),
    });
  }

  getValueFromFormGroup(fg: FormGroup):Skills{
    return {
     skill1: fg.controls.skill1.value,
     skill2: fg.controls.skill2.value,
     skill3: fg.controls.skill3.value,
      year:fg.controls.year.value,
    };
  }

  async addFormDataToFirestore(skillsData: any) {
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
            skills: skillsData
          }
        }
      };
      await setDoc(userDocRef, updatedUserData);
    }
  }
}

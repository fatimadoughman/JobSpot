import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Education} from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class EducationFormGroupService {
  constructor(public fb: FormBuilder, private authservice:AuthService) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    level: new FormControl(null,[Validators.required]),
    field: new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Education{
  return {
   level: fg.controls.level.value,
    field:fg.controls.field.value,
  };
}

async addFormDataToFirestore(educationData: any) {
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
          education: educationData
        }
      }
    };
    await setDoc(userDocRef, updatedUserData);
  }
}
}

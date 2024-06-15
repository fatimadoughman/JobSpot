import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Language } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';


@Injectable({
  providedIn: 'root'
})
export class LanguageFromGroupService {

constructor(public fb: FormBuilder, private authservice:AuthService) { }
getFormGroup(): FormGroup {
  return new FormGroup({
    language1: new FormControl(null,[Validators.required]),
    proficiency1 : new FormControl(null,[Validators.required]),
    language2: new FormControl(null),
    proficiency2 : new FormControl(null),
  });
}

getValueFromFormGroup(fg: FormGroup):Language{
  return {
   language1: fg.controls.language1.value,
   proficiency1 :fg.controls.proficiency1.value,
   language2: fg.controls.language2.value,
   proficiency2 :fg.controls.proficiency2.value,
  };
}

async addFormDataToFirestore(languageData: any) {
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
          language: languageData
        }
      }
    };
    await setDoc(userDocRef, updatedUserData);
  }
}
}

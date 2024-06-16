import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup,} from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { ReadyToWork } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class ReadyToWorkFormGroupService {

constructor(public fb: FormBuilder, private authservice:AuthService) { }

getFormGroup(): FormGroup {
    return new FormGroup({
        readytowork: new FormControl('Yes'),
        dateofbeingready:new FormControl(null)
    });
}

getValueFromFormGroup(fg: FormGroup):ReadyToWork {
    return {
       readytowork: fg.controls.readytowork.value,
       dateofbeingready:fg.controls.dateofbeingready.value,
    };
}

async addFormDataToFirestore(readyToWorkData: any) {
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
          readyToWork: {
            readyToWork: readyToWorkData
          }
        }
      };
      await setDoc(userDocRef, updatedUserData);
    }
  }
}

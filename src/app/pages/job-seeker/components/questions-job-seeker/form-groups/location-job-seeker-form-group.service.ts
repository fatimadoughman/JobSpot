import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { LocationJobSeeker } from '../models/questions-job-seeker';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LocationJobSeekerFormGroupService {

  constructor(public fb: FormBuilder,private authservice:AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            city: new FormControl(null, [Validators.required]),
            postalCode: new FormControl(null, [Validators.min(0)]),
            likeRemote: new FormControl('Yes'),
        });
    }

    getValueFromFormGroup(fg: FormGroup): LocationJobSeeker {
        return {
            city: fg.controls.city.value,
            postalCode: fg.controls.postalCode.value,
            likeRemote: fg.controls.likeRemote.value,
        };
    }

    async addFormDataToFirestore(locationData: any) {
      const db = getFirestore();
      const userId = this.authservice.getDocId();
      const userDocRef = doc(db, 'Users', userId);
      const userDocSnapshot = await getDoc(userDocRef);

      if (userDocSnapshot.exists()) {
        const existingUserData = userDocSnapshot.data();
        const updatedUserData = {
          ...existingUserData,
          question: {
            ...(existingUserData.question || {}),
            location: locationData,

          }   , resume: {
              objective: 'To leverage my skills and experiences to contribute to a dynamic organization while growing professionally. I aim to apply my expertise in a challenging role with career advancement opportunities, driving success through innovation and teamwork.',
              responsibilities: 'Key responsibilities: Efficiently manage tasks and projects to achieve goals, ensuring high-quality outcomes and adherence to deadlines. Enhance productivity through team coordination and continuous improvement.',
              communication: 'Strong communication skills enabling effective collaboration and clear exchange of ideas with team members and stakeholders. Present complex information understandably and foster open dialogue to support objectives.',
              leadership: `Proven leader fostering positive team environment, driving initiatives aligned with organization's vision. Inspire and mentor for optimal performance, lead by example with commitment to excellence.`,
              month1: 'Month',
              from1: 'YYYY',
              to1: 'YYYY',
              month2: 'Month',
              from2: 'YYYY',
              to2: 'YYYY',
            },
            CVUrl: '',
            CVName: '',
        };
        await setDoc(userDocRef, updatedUserData);
      }
    }



}

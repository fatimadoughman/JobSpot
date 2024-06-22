import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { EmployerProfile } from '../models/employer-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';

@Injectable({
  providedIn: 'root'
})
export class EmployerProfileFormGroupService {
  storage = getStorage()
  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            companyName: new FormControl(null),
            profilePhoto: new FormControl(null),
            email: new FormControl(null),
            websiteLink: new FormControl(null),
            linkeIn: new FormControl(null),
            location: new FormControl(null),
            desc: new FormControl(null),
            founded: new FormControl(null),
            domain: new FormControl(null),
            size: new FormControl(null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): EmployerProfile {
        return {
            companyName: fg.controls.companyName.value,
            profilePhoto: fg.controls.profilePhoto.value,
            email: fg.controls.email.value,
            websiteLink: fg.controls.websiteLink.value,
            linkeIn: fg.controls.linkeIn.value,
            location: fg.controls.location.value,
            desc: fg.controls.desc.value,
            founded: fg.controls.founded.value,
            domain: fg.controls.domain.value,
            size: fg.controls.size.value
        };
    }

    async getUserDataFromFirestore(collection: string, docId: string) {
        try {
          const db = getFirestore();
          const docRef = doc(db, collection, docId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const userData = docSnap.data();
            const profileUrl = userData?.question?.profileUrl;
            console.log(profileUrl)
            return { ...userData };
          } else {
            console.error(`No document found with ID: ${docId}`);
            return null;
          }
        } catch (error) {
          console.error('Error retrieving user data from Firestore:', error);
          return null;
        }
      }

      async getprofileUrl(profileUrl: string) {
        try {
            const storage = getStorage();
            const logoRef = ref(storage, profileUrl);
            const logoDownloadUrl = await getDownloadURL(logoRef);
            return logoDownloadUrl;
        } catch (error) {
            console.error('Error retrieving logo URL from Firebase Storage:', error);
            return null;
          }
      }

      async addLogoToPostingJobCollection(uploadedProfile: File): Promise<string> {
        const db = getFirestore();
        const docId = localStorage.getItem('docid');
        if (!docId) {
            throw new Error('Users ID not found in localStorage');
        }
        const storageRefprofile = ref(this.storage, `images/${uploadedProfile.name}`);
        await uploadBytes(storageRefprofile, uploadedProfile);
        const profileUrl = await getDownloadURL(storageRefprofile);
        const postingJobDocRef = doc(db, 'Users', docId);
        const jobData = {
            profileUrl: profileUrl,
            updatedAt: new Date(),
        };
        await setDoc(postingJobDocRef, jobData, { merge: true });
        return profileUrl;
    }
}

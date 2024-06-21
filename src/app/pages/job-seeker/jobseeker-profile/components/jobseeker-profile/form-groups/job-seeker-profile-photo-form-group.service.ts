import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { JobSeekerProfile } from '../../../models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';

@Injectable({
  providedIn: 'root'
})
export class JobSeekerProfilePhotoFormGroupService {

  storage = getStorage();

  constructor(public fb: FormBuilder) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            name: new FormControl(null),
            email: new FormControl(null),
            phone: new FormControl(null),
            location: new FormControl(null),
            profilePhoto: new FormControl(null),
            linkedIn: new FormControl(null),
        });
    }

    getValueFromFormGroup(fg: FormGroup): JobSeekerProfile {
        return {
            name: fg.controls.name.value,
            email: fg.controls.email.value,
            phone: fg.controls.phone.value,
            location: fg.controls.location.value,
            profilePhoto: fg.controls.profilePhoto.value,
            linkedIn: fg.controls.linkedIn.value
        };
    }

    async getUserDataFromFirestore(collection: string, docId: string) {
        try {
          const db = getFirestore();
          const docRef = doc(db, collection, docId);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const userData = docSnap.data();
            const profileUrl = userData?.profileUrl;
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

      async getProfileUrl(profileUrl: string) {
        try {
            const storage = getStorage();
            const logoRef = ref(storage, profileUrl);
            const logoDownloadUrl = await getDownloadURL(logoRef);
            console.log(logoDownloadUrl)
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

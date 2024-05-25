import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { OnlinePresence } from '../models/questions-company';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';



@Injectable({
    providedIn: 'root',
})
export class OnlinePresenceFormGroupService {

    storage = getStorage();

    constructor(public fb: FormBuilder,

        private authService: AuthService) { }

    getFormGroup(): FormGroup {
        return new FormGroup({
            linkedIn: new FormControl(null, [Validators.required]),
            facebook: new FormControl(null),
            others: new FormControl(null),
        });

    }

    getValueFromFormGroup(fg: FormGroup): OnlinePresence {
        return {
            linkedIn: fg.controls.linkedIn.value,
            facebook: fg.controls.facebook.value,
            others: fg.controls.others.value,
        };

    }

    async addFormDataToFirestore(userData: any, uploadedLogo: File, uploadedImage: File): Promise<any> {
              const db = getFirestore();
              const userId = this.authService.getDocId();
              const userDocRef = doc(db, 'Users', userId);
              const userDocSnapshot = await getDoc(userDocRef);
                const storageRefLogo = ref(this.storage, `images/${uploadedLogo.name}`);
                const storageRefImage = ref(this.storage, `images/${uploadedImage.name}`);
                await uploadBytes(storageRefLogo, uploadedLogo);
                await uploadBytes(storageRefImage, uploadedImage);
                const logoUrl = await getDownloadURL(storageRefLogo);
                const imageUrl = await getDownloadURL(storageRefImage);
        if (userDocSnapshot.exists()) {
          const existingUserData = userDocSnapshot.data();
          const updatedUserData = {
            ...existingUserData,
            question: {
              ...(existingUserData.question || {}),
              onlinepresence: userData, logoUrl, imageUrl
            }
          };
          await setDoc(userDocRef, updatedUserData);
        }

            }}


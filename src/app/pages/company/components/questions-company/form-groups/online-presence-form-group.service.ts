import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';
import { OnlinePresence } from '../models/questions-company';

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

        // Upload logo and image to Firebase Storage
        const storageRefLogo = ref(this.storage, `images/${uploadedLogo.name}`);
        const storageRefImage = ref(this.storage, `images/${uploadedImage.name}`);
        await uploadBytes(storageRefLogo, uploadedLogo);
        await uploadBytes(storageRefImage, uploadedImage);

        // Get download URLs for the uploaded files
        const logoUrl = await getDownloadURL(storageRefLogo);
        const imageUrl = await getDownloadURL(storageRefImage);

        // Update user document with the new URLs
        if (userDocSnapshot.exists()) {
            const existingUserData = userDocSnapshot.data();
            const updatedUserData = {
                ...existingUserData,
                question: {
                    ...(existingUserData.question || {}),
                    onlinepresence: userData,
                    logoUrl,
                    imageUrl
                }
            };
            await setDoc(userDocRef, updatedUserData);
        }

        // Add logo URL to the "postingjob" collection
        await this.addLogoToPostingJobCollection(uploadedLogo,uploadedImage);
    }

    async addLogoToPostingJobCollection(uploadedLogo: File,uploadedImage:File): Promise<void> {
        const db = getFirestore();
        const docId = localStorage.getItem('postingid');
        if (!docId) {
            throw new Error('Posting ID not found in localStorage');
        }
        const storageRefLogo = ref(this.storage, `images/${uploadedLogo.name}`);
        const storageRefImage = ref(this.storage, `images/${uploadedImage.name}`);
        await uploadBytes(storageRefLogo, uploadedLogo);
        await uploadBytes(storageRefImage, uploadedImage);
        const logoUrl = await getDownloadURL(storageRefLogo);
        const imageUrl = await getDownloadURL(storageRefImage);
        const postingJobDocRef = doc(db, 'postingjob', docId);
        const jobData = {
            logoUrl: logoUrl,
            imageUrl:imageUrl,
            updatedAt: new Date(),
        };
        await setDoc(postingJobDocRef, jobData, { merge: true });
    }




}

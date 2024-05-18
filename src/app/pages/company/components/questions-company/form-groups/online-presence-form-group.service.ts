import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Injectable } from '@angular/core';
import { OnlinePresence } from '../models/questions-company';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';


@Injectable({
    providedIn: 'root',
})
export class OnlinePresenceFormGroupService {

    storage = getStorage();

    constructor(public fb: FormBuilder,
        private router: Router,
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
        return new Promise(async () => {
            try {
                const db = getFirestore();
                const userId= this.authService.getUserId();
                const userDocRef = doc(db, "Users", userId);
                const storageRefLogo = ref(this.storage, `images/${uploadedLogo.name}`);
                const storageRefImage = ref(this.storage, `images/${uploadedImage.name}`);
                await uploadBytes(storageRefLogo, uploadedLogo);
                await uploadBytes(storageRefImage, uploadedImage);
                const logoUrl = await getDownloadURL(storageRefLogo);
                const imageUrl = await getDownloadURL(storageRefImage);
                const questionsData = {
                    questions: {
                        "online-presence": { ...userData, logoUrl, imageUrl }
                    }
                };
                setDoc(userDocRef, questionsData, { merge: true });
                this.router.navigate([`${ApplicationRoutes.PayAndBenefits}`]);
            }  catch (error) {
                console.error('Error adding user data to Firestore:', error);
                throw error;
            }
        })
      }
}

import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Compensation } from '../models/posting-job-model';
import { collection, doc, getDoc, getDocs, getFirestore, query, setDoc, where} from 'firebase/firestore';
import { minLessThanMaxValidator } from '@root/shared/automatic-form-validation/validators';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';



@Injectable({
  providedIn: 'root'
})
export class CompensationFormGroupService {
  compensationForm: FormGroup;

  constructor(public fb: FormBuilder,) { }

    getFormGroup(): FormGroup {
        this.compensationForm = new FormGroup({
             typeofpay: new FormControl(null),
             min: new FormControl(null),
             max: new FormControl(null),
             rate: new FormControl(null),
             single: new FormControl(null),
        }, { validators: minLessThanMaxValidator('min', 'max') });

    return this.compensationForm;
    }

    getValueFromFormGroup(fg: FormGroup): Compensation {
        return {
            typeofpay: fg.controls.typeofpay.value,
            min: fg.controls.typeofpay.value,
            max: fg.controls.typeofpay.value,
            rate: fg.controls.typeofpay.value,
            single:fg.controls.single.value,

}
    }
    async addFormDataToFirestore(locationData: any) {
      try {
        const db = getFirestore();
        const postingCustomDocId = localStorage.getItem('docidnew');
        const postingDocRef = doc(db, 'postingjob', postingCustomDocId);
        await setDoc(postingDocRef, { compansation: locationData }, { merge: true });
        console.log("Data added to postingjob document with ID: ", postingCustomDocId);
      } catch (error) {
        console.error("Error adding data to postingjob document:", error);
      }
    }

    async createNotification() {
      const db = getFirestore();
      const storage = getStorage();
      const postingId = localStorage.getItem('docidnew');

      try {
        const postingDocRef = doc(db, 'postingjob', postingId);
        const postingDocSnap = await getDoc(postingDocRef);

        if (postingDocSnap.exists()) {
          const postingData = postingDocSnap.data();
          const logoRefPath = postingData.logoUrl;
          const jobtitle=postingData.jobtitle
          console.log(postingData)

          let logoUrl = '';
          if (logoRefPath) {
            const logoRef = ref(storage, logoRefPath);
            logoUrl = await getDownloadURL(logoRef);
          }

          const usersQuery = query(collection(db, 'Users'), where('question.desiredjob.jobTitle', '==', jobtitle));
          const usersQuerySnapshot = await getDocs(usersQuery);

          usersQuerySnapshot.forEach(async (userDoc) => {
            const userData = userDoc.data();
            const email = userData.email;
            const notificationId = `${email}_${jobtitle}`;
            const notificationData = {
              message: `There is a job posting that matches your job title: ${jobtitle}`,
              createdAt: this.formatDate,
              email: email,
              read: false,
              notiID: notificationId,
              userLogoUrl: logoUrl,
              companyname: postingData.companyname
            };

            const notificationRef = doc(db, 'Notifications', notificationId);
            await setDoc(notificationRef, notificationData);
          });
        } else {
          console.error('Posting document not found:', postingId);
        }
      } catch (error) {
        console.error('Error creating notifications:', error);
      }
    }







   formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'pm' : 'am';
    hours = hours % 12;
    hours = hours ? hours : 12; // Handle midnight (0 hours)
    const formattedTime = `${hours}:${minutes} ${ampm}`;
    return `${month}/${day}/${year} ${formattedTime}`;
  }
   currentDate = new Date();
   formattedDateTime = this.formatDate(this.currentDate);


}


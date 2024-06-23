import { Injectable } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ApplyToJob } from '../models/apply.model';
import { getFirestore, addDoc, collection, getDoc, doc, setDoc, getDocs, query, where, } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, getStorage } from 'firebase/storage';


export function exactLengthValidator(length: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value && value.toString().length !== length) {
      return { exactLength: { requiredLength: length, actualLength: value.toString().length } };
    }
    return null;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ApllyToJobFormGroupService {
  storage = getStorage();

  constructor(public fb: FormBuilder) { }

  getFormGroup(): FormGroup {
    return new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
      fullname: new FormControl(null, [Validators.required]),
      phonenb: new FormControl(null, [Validators.required, exactLengthValidator(8)]),
      prevjob: new FormControl(null, [Validators.required]),
      linkedin: new FormControl(null),
      facebook: new FormControl(null),
      coverletter: new FormControl(null),
    });
  }

  getValueFromFormGroup(fg: FormGroup): ApplyToJob {
    return {
      email: fg.controls.email.value,
      fullname: fg.controls.fullname.value,
      phonenb: fg.controls.phonenb.value,
      prevjob: fg.controls.prevjob.value,
      linkedin: fg.controls.linkedin.value,
      facebook: fg.controls.facebook.value,
      coverletter: fg.controls.coverletter.value,
    };
  }

  async addFormDataToFirestore(locationData: any, uploadedCV: File, companyName: string, jobtitle: any,logocompany:File,companyuserid:string): Promise<any> {
    try {

      const db = getFirestore();
      const applyId = localStorage.getItem('applyid');
      const userId = localStorage.getItem('userId');
      if (!applyId || !userId) {
        console.error('apply ID or User ID not found in local storage.');
        return;
      }

      const storageRefCV = ref(this.storage, `CV/${uploadedCV.name}`);
      await uploadBytes(storageRefCV, uploadedCV);
      const CVUrl = await getDownloadURL(storageRefCV);
      const docRef = await addDoc(collection(db, 'applyjob'), {
        userId: userId,
        applyid: applyId,
        CVUrl,
        companyName: companyName,
        jobtitle: jobtitle,
        logocompany:logocompany,
        companyuserid:companyuserid,
        ...locationData
      });
      localStorage.setItem('docidnew', docRef.id);
    } catch (error) {
      console.error("Error adding apply:", error);
    }
  }

  async fetchJobDescriptionFromFirestore(uid: string): Promise<any> {
    const db = getFirestore();
    try {
      if (!uid) {
        throw new Error('Job ID is not provided');
      }
      const jobDoc = await getDoc(doc(db, 'postingjobs', uid));
      return jobDoc.exists() ? jobDoc.data() : null;
    } catch (error) {
      console.error('Error fetching job description:', error);
      return null;
    }
  }

  private jobData: any;
  setJobData(data: any) {
    this.jobData = data;
  }

  getJobData() {
    return this.jobData;
  }



  async createNotification(userid: string) {
    const db = getFirestore();

    try {
        const usersQuery = query(collection(db, 'applyjob'), where('applyid', '==', userid),where('jobtitle','!=',null));
        const usersQuerySnapshot = await getDocs(usersQuery);


        for (const userDoc of usersQuerySnapshot.docs) {
            const notiData = userDoc.data();
            const jobtitle =notiData.jobtitle;
            const companyname =notiData.companyName;
            const logocompany =notiData.logocompany;
            const uid =notiData.userId;


            const notificationId = `${jobtitle}_${userid}_${Date.now()}`;

            const notificationsQuery = query(
                collection(db, 'NotificationsJob'),
                where('jobtitle', '==', jobtitle),
                where('uid', '==', uid)
            );
            const notificationsQuerySnapshot = await getDocs(notificationsQuery);
            if (notificationsQuerySnapshot.empty) {
                const storage = getStorage();
                const logoRef = ref(storage, logocompany);
                const profileUrl = await getDownloadURL(logoRef);


                const notificationData = {
                    message: `Thank you for applying to ${companyname}. We've received your application for ${jobtitle}.`,
                    createdAt: new Date().toLocaleString('en-US', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                    }),
                    read: false,
                    role: "jobseeker",
                    notiID: notificationId,
                    companyname: companyname,
                    jobtitle: jobtitle,
                    userprofileUrl: profileUrl,
                    uid: uid
                };

                const notificationRef = doc(db, 'NotificationsJob', notificationId);
                await setDoc(notificationRef, notificationData);
            } else {
                console.log(`Notification for jobtitle "${jobtitle}" and uid "${uid}" already exists.`);
            }
        }

    } catch (error) {
        console.error('Error creating notifications:', error);
    }
}


async fetchNotifications(userId: string): Promise<any[]> {
  const db = getFirestore();

  try {
      const notificationsRef = collection(db, 'NotificationsJob');
      const notificationsQuery = query(notificationsRef, where('uid', '==', userId));
      const notificationsSnapshot = await getDocs(notificationsQuery);

      const notifications: any[] = [];
      notificationsSnapshot.forEach(doc => {
          notifications.push(doc.data());
      });

      return notifications;
  } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
  }
}





async createNotification1(userid: string) {
  const db = getFirestore();

  try {
      const usersQuery = query(collection(db, 'applyjob'), where('applyid', '==', userid),where('jobtitle','!=',null));
      const usersQuerySnapshot = await getDocs(usersQuery);


      for (const userDoc of usersQuerySnapshot.docs) {
          const notiData = userDoc.data();
          const jobtitle =notiData.jobtitle;
          const companyname =notiData.companyName;
          const logocompany =notiData.logocompany;
          const uid =notiData.companyuserid;

          

          const notificationId = `${jobtitle}_${userid}_${Date.now()}`;
          const notificationsQuery = query(
              collection(db, 'NotificationsComp'),
              where('jobtitle', '==',jobtitle),
              where('uid', '==', uid)
          );
          const notificationsQuerySnapshot = await getDocs(notificationsQuery);
          if (notificationsQuerySnapshot.empty) {
              const storage = getStorage();
              const logoRef = ref(storage, logocompany);
              const profileUrl = await getDownloadURL(logoRef);


              const notificationData = {
                message: `A job seeker has applied for the ${jobtitle} position.`,
                  createdAt: new Date().toLocaleString('en-US', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true
                  }),
                  read: false,
                  role: "company",
                  notiID: notificationId,
                  companyname: companyname,
                  jobtitle: jobtitle,
                  userprofileUrl: profileUrl,
                  uid: uid
              };

              const notificationRef = doc(db, 'NotificationsComp', notificationId);
              await setDoc(notificationRef, notificationData);
          } else {
              console.log(`Notification for jobtitle "${jobtitle}" and uid "${uid}" already exists.`);
          }
      }

  } catch (error) {
      console.error('Error creating notifications:', error);
  }
}

async fetchNotifications1(userId: string): Promise<any[]> {
  const db = getFirestore();

  try {
      const notificationsRef = collection(db, 'NotificationsComp');
      const notificationsQuery = query(notificationsRef, where('uid', '==', userId));
      const notificationsSnapshot = await getDocs(notificationsQuery);

      const notifications: any[] = [];
      notificationsSnapshot.forEach(doc => {
          notifications.push(doc.data());
      });

      return notifications;
  } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
  }
}

}



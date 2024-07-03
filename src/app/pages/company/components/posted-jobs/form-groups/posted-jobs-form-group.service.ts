import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { PostedJobs } from '../models/posted-jobs.model';
import {  collection,   getDocs, getFirestore, query, updateDoc, where } from 'firebase/firestore';
import {  getStorage } from 'firebase/storage';


@Injectable({
    providedIn: 'root',
})
export class PostedJobsFormGroupService {
    constructor(public fb: FormBuilder) { }
      storage = getStorage();


    getFormGroup(item: PostedJobs): FormGroup {
        return new FormGroup({
            id: new FormControl(item.jobtitle || null),

            jobtitle: new FormControl(item.jobtitle || null),
            companyname: new FormControl(item.companyname || null),
            country: new FormControl(item.country || null),
            language: new FormControl(item.language || null),
            nbofposition: new FormControl(item.nbofposition || null),
            userId: new FormControl(item.userId || null),
            postingid: new FormControl(item.postingid || null),
            applyJobCount: new FormControl(item.applyJobCount || null),
            compensation: this.fb.group({
                max: new FormControl(item.compansation?.max || null),
                min: new FormControl(item.compansation?.min || null),
                rate: this.fb.group({
                    value: new FormControl(item.compansation?.rate?.value || null),

                }),
                single: new FormControl(item.compansation?.single || null),
                typeofpay: this.fb.group({
                    name: new FormControl(item.compansation?.typeofpay?.name || null),
                    value: new FormControl(item.compansation?.typeofpay?.value || null),
                }),
            }),
            describe: this.fb.group({
                jobdesc: new FormControl(item.describe?.jobdesc || null),
                rolelocation: new FormControl(item.describe?.rolelocation || null),
                skill0: new FormControl(item.describe?.skill0 || null),
                skill1: new FormControl(item.describe?.skill1 || null),
                skill2: new FormControl(item.describe?.skill2 || null),
            }),
            include: this.fb.group({
                resp0: new FormControl(item.include?.resp0 || null),
                resp1: new FormControl(item.include?.resp1 || null),
                resp2: new FormControl(item.include?.resp2 || null),
                time: new FormControl(item.include?.time || null),
            }),
            periodofexp: this.fb.group({
                name: new FormControl(item.periodofexp?.name || null),
            }),
            schedule: this.fb.group({
                name: new FormControl(item.schedule?.name || null),
            }),
        });
    }

    getValueFromFormGroup(fg: FormGroup): PostedJobs {
        return {
            id: fg.controls.jobtitle.value,
            status:fg.controls.status.value,
            jobtitle: fg.controls.jobtitle.value,
            companyname: fg.controls.companyname.value,
            country: fg.controls.country.value,
            language: fg.controls.language.value,
            nbofposition: fg.controls.nbofposition.value,
            userId: fg.controls.userId.get('userId').value,
            applyJobCount: fg.controls.applyJobCount.value,
            postingid: fg.controls.postingid.value,
            compansation: {
                max: fg.controls.compensation.get('max').value,
                min: fg.controls.compensation.get('min').value,
                rate: {
                    value: fg.controls.compensation.get('rate').get('value').value,

                },
                single: fg.controls.compensation.get('rate').get('single').value,
                typeofpay: {
                    name: fg.controls.compensation.get('typeofpay').get('name').value,
                    value: fg.controls.compensation.get('typeofpay').get('value').value,
                },
            },
            describe: {
                jobdesc: fg.controls.describe.get('jobdesc').value,
                rolelocation: fg.controls.describe.get('rolelocation').value,
                skill0: fg.controls.describe.get('skill0').value,
                skill1: fg.controls.describe.get('skill1').value,
                skill2: fg.controls.describe.get('skill2').value,
            },
            include: {
                resp0: fg.controls.include.get('resp0').value,
                resp1: fg.controls.include.get('resp1').value,
                resp2: fg.controls.include.get('resp2').value,
                time: fg.controls.include.get('time').value,
            },
            periodofexp: {
                name: fg.controls.periodofexp.get('name').value,
            },
            schedule: {
                name: fg.controls.schedule.get('name').value,
            },
        };
    }
    async getAllPostedJobsFromFirestore(collectionName: string): Promise<any[]> {
      try {
        const db = getFirestore();
        const querySnapshot = await getDocs(collection(db, collectionName));
        const postedJobs: any[] = [];
        const userId = localStorage.getItem('userId');
        querySnapshot.forEach((doc) => {
          const data = doc.data() as PostedJobs;

          if (data.userId === userId && data.jobtitle) {

            const jobType = data.include?.time || '';
            let PeriodOfExp = data.periodofexp?.name;

            const transformedData = {
              id: data.jobtitle,
              jobtitle: data.jobtitle,
              companyname: data.companyname,
              country: data.country,
              language: data.language,
              role: data.describe?.rolelocation,
              nbofposition: data.nbofposition,
              userId: data.userId,
              applyJobCount: data.applyJobCount,
              postingid: data.postingid,
              min: data.compansation?.min,
              max: data.compansation?.max,
              single: data.compansation?.single,
              typeofpay: data.compansation?.typeofpay?.value,
              describe: data.describe?.jobdesc,
              skill0: data.describe?.skill0,
              skill1: data.describe?.skill1,
              skill2: data.describe?.skill2,
              resp0: data.include?.resp0,
              resp1: data.include?.resp1,
              resp2: data.include?.resp2,
              periodofexp: PeriodOfExp,
              schedule: data.schedule.name,
              jobType: jobType,

            };

            postedJobs.push(transformedData);
          }
        });

        return postedJobs;
      } catch (error) {
        console.error('Error retrieving posted jobs data from Firestore:', error);
        return [];
      }
    }




    async getAllUsersFromFirestore(): Promise<any[]> {
      try {
        const db = getFirestore();
        const querySnapshot = await getDocs(collection(db, 'Users')) ;
        const users: any[] = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          users.push(data);
        });

        return users;
      } catch (error) {
        console.error('Error retrieving users data from Firestore:', error);
        return [];
      }
    }
    async getAllCompaniesFromFirestore(): Promise<any[]> {
      try {
        const db = getFirestore();
        const querySnapshot = await getDocs(collection(db, 'Users'));
        const companies: any[] = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();

          if (data.type === 'Company') {
            companies.push(data);
          }
        });

        return companies;
      } catch (error) {
        console.error('Error retrieving companies data from Firestore:', error);
        return [];
      }
    }


    async getAllPostedJobsFromFirestorey(collectionName: string): Promise<any[]> {
      try {
          const db = getFirestore();
          const querySnapshot = await getDocs(query(collection(db, collectionName), where('jobtitle', '!=', null)));
          const postedJobs: any[] = [];

          querySnapshot.forEach((doc) => {
              const data = doc.data() as PostedJobs;
              postedJobs.push(data);
          });

          return postedJobs;
      } catch (error) {
          console.error('Error retrieving posted jobs data from Firestore:', error);
          return [];
      }
  }

  async getAllPostedJobsFromFirestoreee(collectionName: string): Promise<any[]> {
    try {
        const db = getFirestore();
        const querySnapshot = await getDocs(query(collection(db, collectionName), where('jobtitle', '!=', null) ));
        const postedJobs: any[] = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data() as PostedJobs;
            postedJobs.push(data);
        });

        return postedJobs;
    } catch (error) {
        console.error('Error retrieving posted jobs data from Firestore:', error);
        return [];
    }
}




  async getAllPostedusers(collectionName: string): Promise<any[]> {
    try {
        const db = getFirestore();
        const querySnapshot = await getDocs(query(collection(db, collectionName), where('createdAt', '!=', null)));
        const postedJobs: any[] = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data() as PostedJobs;
            postedJobs.push(data);

        });

        return postedJobs;
    } catch (error) {
        console.error('Error retrieving posted jobs data from Firestore:', error);
        return [];
    }
}


async  updateUsersWithApplyJobCounts() {
  try {
    const db = getFirestore();

    const usersSnapshot = await getDocs(query(collection(db, 'postingjob'), where('companyname', '!=', null)));

    for (const userDoc of usersSnapshot.docs) {
      const userData = userDoc.data();
      const companyName = userData.companyname;
      const jobTitle = userData.jobtitle;

      const postingJobQuerySnapshot = await getDocs(
        query(collection(db, 'applyjob'), where('jobtitle', '==', jobTitle), where('companyName', '==', companyName))
      );
      const applyJobCount = postingJobQuerySnapshot.size;
      await updateDoc(userDoc.ref, { applyJobCount: applyJobCount });

    }

  } catch (error) {
    console.error('Error updating posting job collection with apply job counts:', error);
  }
}





async  getAllPostedaccounts(): Promise<any[]> {
  try {
    const db = getFirestore();

    const userId = localStorage.getItem('userId');
    if (!userId) {
      throw new Error('User ID not found in local storage');
    }
    const userDocRef = collection(db, 'Users');
    const userQuerySnapshot = await getDocs(query(userDocRef, where('uid', '==', userId)));
    let companyName: string | null = null;

    userQuerySnapshot.forEach((userDoc) => {
      const userData = userDoc.data();

      if (userData.type === 'Company' ) {
        companyName = userData?.question?.aboutcompany?.companyName;

      }
    });

    const applyJobDocRef = collection(db, 'applyjob');
    const applyJobQuerySnapshot = await getDocs(query(applyJobDocRef, where('companyName', '==', companyName)));

    const postedJobs: any[] = [];
    applyJobQuerySnapshot.forEach((applyJobDoc) => {
      const applyJobData = applyJobDoc.data();
      postedJobs.push(applyJobData);

    });

    return postedJobs;
  } catch (error) {
    console.error('Error retrieving posted jobs data from Firestore:', error);
    throw error;
  }
}


}

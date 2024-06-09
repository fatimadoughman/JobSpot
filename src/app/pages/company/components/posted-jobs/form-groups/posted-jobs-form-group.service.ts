import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { PostedJobs } from '../models/posted-jobs.model';
import {  collection, doc, getDocs, getFirestore, query, updateDoc, where } from 'firebase/firestore';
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
            status: new FormControl(item.status || null),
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
                skills: new FormControl(item.describe?.skills || null),
            }),
            include: this.fb.group({
                // responsibilities: new FormControl(item.include?.responsibilities || null),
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
            status: fg.controls.status.value,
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
                skills: fg.controls.describe.get('skills').value,
            },
            include: {
                responsibilities: fg.controls.include.get('responsibilities').value,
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
            const PeriodOfExp = data.periodofexp?.name;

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
              include: data.include,
              periodofexp: PeriodOfExp,
              schedule: data.schedule,
              jobType: jobType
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




  async getAllPostedusers(collectionName: string): Promise<any[]> {
    try {
        const db = getFirestore();
        const querySnapshot = await getDocs(query(collection(db, collectionName), where('createdAt', '!=', null)));
        const postedJobs: any[] = [];

        querySnapshot.forEach((doc) => {
            const data = doc.data() as PostedJobs;
            postedJobs.push(data);
            console.log(data)
        });

        return postedJobs;
    } catch (error) {
        console.error('Error retrieving posted jobs data from Firestore:', error);
        return [];
    }
}

async countDocumentsWithSameCompanyAndJobTitle() {
  try {
    const db = getFirestore();

    // Retrieve all documents from the collection where jobtitle field exists
    const querySnapshot = await getDocs(
      query(collection(db, 'applyjob'), where('jobtitle', '!=', null))
    );

    // Initialize an object to store counts for each combination of companyName and jobTitle
    const counts: { [key: string]: number } = {};

    // Iterate over each document in the collection
    querySnapshot.forEach(doc => {
        const data = doc.data() as any; // Assuming you have defined the type of your document data
        const companyName = data.companyName;
        const jobtitle = data.jobtitle;

        // Generate a unique key for each combination of companyName and jobTitle
        const key = `${companyName}_${jobtitle}`;

        // Increment the count for the current combination of companyName and jobTitle
        counts[key] = (counts[key] || 0) + 1;
    });
    // Return the counts object
    return counts;

  } catch (error) {
      console.error('Error counting documents:', error);
      return {};
  }
}

async updateUsersWithApplyJobCounts() {
  try {
    const db = getFirestore();

    // Step 1: Query users collection for documents with type "company"
    const usersSnapshot = await getDocs(query(collection(db, 'Users'), where('type', '==', 'Company')));

    // Iterate over each user document
    for (const userDoc of usersSnapshot.docs) {

      const userData = userDoc.data();
      const companyName = userData.question?.aboutcompany?.companyName;

      // Step 2: Query posting job collection to count documents with the same company name
      const postingJobQuerySnapshot = await getDocs(query(collection(db, 'postingjob'), where('companyname', '==', companyName)));

      // Get the count of posting job documents
      const applyJobCount = postingJobQuerySnapshot.size;

      // Step 3: Update the posting job documents with the apply job count
      postingJobQuerySnapshot.forEach(async (postingJobDoc) => {
        const postingJobDocId = postingJobDoc.id;
        await updateDoc(doc(db, 'postingjob', postingJobDocId), { applyJobCount });
      });
    }

    console.log('Posting job collection updated successfully with apply job counts.');
  } catch (error) {
    console.error('Error updating posting job collection with apply job counts:', error);
  }
}


async  getAllPostedaccounts(): Promise<any[]> {
  try {
    const db = getFirestore();

    // Step 1: Retrieve UID from local storage
    const userId = localStorage.getItem('userId');
    if (!userId) {
      throw new Error('User ID not found in local storage');
    }

    // Step 2: Fetch company name from "Users" collection using UID and type
    const userDocRef = collection(db, 'Users'); // Assuming the collection name is "Users"
    const userQuerySnapshot = await getDocs(query(userDocRef, where('uid', '==', userId)));
    let companyName: string | null = null;
    userQuerySnapshot.forEach((userDoc) => {
      const userData = userDoc.data();console.log(userData)
      if (userData.type === 'Company') {
        companyName = userData.question?.aboutCompany?.companyName;
      }
    });



    // Step 3: Fetch documents from "applyjob" collection using company name
    const applyJobDocRef = collection(db, 'applyjob'); // Assuming the collection name is "applyjob"
    const applyJobQuerySnapshot = await getDocs(query(applyJobDocRef, where('companyName', '==', companyName)));

    const postedJobs: any[] = [];
    applyJobQuerySnapshot.forEach((applyJobDoc) => {
      const applyJobData = applyJobDoc.data();
      postedJobs.push(applyJobData);
      console.log(applyJobData);
    });

    return postedJobs;
  } catch (error) {
    console.error('Error retrieving posted jobs data from Firestore:', error);
    throw error; // Re-throw the error to propagate it to the caller if necessary
  }
}


}

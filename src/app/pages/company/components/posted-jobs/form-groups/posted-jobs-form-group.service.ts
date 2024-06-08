import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { PostedJobs } from '../models/posted-jobs.model';
import {  collection, getDocs, getFirestore, query, where } from 'firebase/firestore';
import {  getStorage } from 'firebase/storage';

@Injectable({
    providedIn: 'root',
})
export class PostedJobsFormGroupService {
    constructor(public fb: FormBuilder) { }
storage = getStorage();
    getFormGroup(item: PostedJobs): FormGroup {
        return new FormGroup({
            id: new FormControl(item.id || null),
            jobtitle: new FormControl(item.jobtitle || null),
            companyname: new FormControl(item.companyname || null),
            country: new FormControl(item.country || null),
            language: new FormControl(item.language || null),
            nbofposition: new FormControl(item.nbofposition || null),
            userId: new FormControl(item.userId || null),
            postingid: new FormControl(item.postingid || null),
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
            id: fg.controls.id.value,
            jobtitle: fg.controls.jobtitle.value,
            companyname: fg.controls.companyname.value,
            country: fg.controls.country.value,
            language: fg.controls.language.value,
            nbofposition: fg.controls.nbofposition.value,
            userId: fg.controls.userId.get('userId').value,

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
              id: data.userId,
              jobtitle: data.jobtitle,
              companyname: data.companyname,
              country: data.country,
              language: data.language,
              role: data.describe?.rolelocation,
              nbofposition: data.nbofposition,
              userId: data.userId,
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





}



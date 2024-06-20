import { Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { getFirestore, doc, getDoc, updateDoc } from 'firebase/firestore';
import { ButtonModule } from 'primeng/button';
import { TimelineModule } from 'primeng/timeline';
import { AuthService } from '@root/authentication/services/auth.service';
import { ReviewJobFormGroupService } from '../../../form-group/review-job-from-group.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-review-job',
  templateUrl: './review-job.component.html',
  styleUrls: ['./review-job.component.scss'],
  standalone: true,
  providers: [MessageService],
  imports: [
    MatButtonModule,
    MatStepperModule,
    MatIconModule,
    ButtonModule,
    TimelineModule,
    ReactiveFormsModule,
    ToastModule,
    AsyncPipe,
    MatProgressSpinnerModule
  ]
})
export class ReviewJobComponent implements OnInit {
  isEditMode: boolean = false;
  isDirty: boolean = false;
  postingDetails: any = {};
  postingInfo: any;
  isEditModeAbout: boolean = false;
  fg: FormGroup;
  edit: boolean = false;
  isSpinning$: Observable<boolean>;

  constructor(
    private router: Router,
    private authService: AuthService,
    private reviewForm: ReviewJobFormGroupService,
    private messageService: MessageService,
    private spinnerService: SpinnerService
  ) {}

  async ngOnInit() {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    const docIdNew = localStorage.getItem('docidnew');
    const docId = localStorage.getItem('docid');
    this.fg = this.reviewForm.getFormGroup();

    if (docIdNew) {
      this.postingDetails = await this.getUserDataFromFirestore('postingjob', docIdNew);
    }
    if (docId) {
      this.postingInfo = await this.getUserDataFromFirestore('Users', docId);
    }

    this.patchForm();
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }
  onClickSave() {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    if (this.isDirty) {

      this.messageService.add({ key: 'bc', severity: 'warn', summary: 'Attention!', detail: 'You have unsaved information! ' });
      setTimeout(() => {
     }, 3000);


    } else {
      this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
    }
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }


  async saveChanges() {

    this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
  }

  async getUserDataFromFirestore(collection: string, docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, collection, docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.error(`No document found with ID: ${docId}`);
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data from Firestore:', error);
      return null;
    }
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickCancelAbout() {
    this.isEditModeAbout = false;
    this.edit = !this.edit;
  }

  toggleEdit() {
    this.isEditModeAbout = true;
    this.edit = !this.edit;
    this.isEditMode = true;
  }

  patchForm() {
    if (this.postingDetails || this.postingInfo) {
      const formValues = {
        jobtitle: this.postingDetails?.jobtitle || this.fg.controls['jobtitle'].value || '',
        desc: this.postingDetails?.describe?.jobdesc || this.fg.controls['desc'].value || '',
        paymin: this.postingDetails?.compansation?.min || this.fg.controls['paymin'].value || '',
        paymax: this.postingDetails?.compansation?.max || this.fg.controls['paymax'].value || '',
        paysingle: this.postingDetails?.compansation?.single|| this.fg.controls['paysingle'].value || '',
        rate: this.postingDetails?.compansation?.rate?.value || this.fg.controls['rate'].value || '',
        jobtype: this.postingDetails?.include?.time || this.fg.controls['jobtype'].value || '',
        schedule: this.postingDetails?.schedule?.name || this.fg.controls['schedule'].value || '',
        nbofposition: this.postingDetails?.nbofposition || this.fg.controls['nbofposition'].value || '',
        skill0: this.postingDetails?.describe?.skill0 || this.fg.controls['skill0'].value || '',
        skill1: this.postingDetails?.describe?.skill1 || this.fg.controls['skill1'].value || '',
        skill2: this.postingDetails?.describe?.skill2 || this.fg.controls['skill2'].value || '',
        language: this.postingDetails?.language || this.fg.controls['language'].value || '',
        companyname: this.postingDetails?.companyname || this.fg.controls['companyname'].value || '',
        country: this.postingInfo?.question?.aboutcompany?.jobLocation || this.fg.controls['country'].value || '',
        rolelocation: this.postingDetails?.describe?.rolelocation || this.fg.controls['rolelocation'].value || '',
        periodofexp: this.postingDetails?.periodofexp?.name || this.fg.controls['periodofexp'].value || '',
        resp0: this.postingDetails?.include?.resp0 || this.fg.controls['resp0'].value || '',
        resp1: this.postingDetails?.include?.resp1 || this.fg.controls['resp1'].value || '',
        resp2: this.postingDetails?.include?.resp2 || this.fg.controls['resp2'].value || '',
        companySize: this.postingInfo?.question?.additionalinfo?.companySize || this.fg.controls['companySize'].value || ''
      };
      this.fg.patchValue(formValues);
    }
  }

  async updateFormDataInFirestore(docIdNew: string, docId: string) {
    try {
      const db = getFirestore();

      if (docIdNew) {
        const docRef = doc(db, 'postingjob', docIdNew);
        const currentData = (await getDoc(docRef)).data() || {};
        const updateObject = {
          ...currentData,
          jobtitle: this.fg.controls['jobtitle'].value,
          country: this.fg.controls['country'].value,
          describe: {
            ...currentData.describe,
            jobdesc: this.fg.controls['desc'].value,
            skill0: this.fg.controls['skill0'].value,
            skill1: this.fg.controls['skill1'].value,
            skill2: this.fg.controls['skill2'].value,
            rolelocation: this.fg.controls['rolelocation'].value,
          },
          compansation: {
            ...currentData.compansation,
            min:          this.fg.controls['paymin'].value,
            max: this.fg.controls['paymax'].value,
            single: this.fg.controls['paysingle'].value,
            rate: { value: this.fg.controls['rate'].value },
          },
          include: {
            ...currentData.include,
            time: this.fg.controls['jobtype'].value,
            resp0: this.fg.controls['resp0'].value,
            resp1: this.fg.controls['resp1'].value,
            resp2: this.fg.controls['resp2'].value
          },
          schedule: { name: this.fg.controls['schedule'].value },
          nbofposition: this.fg.controls['nbofposition'].value,
          language: this.fg.controls['language'].value,
          companyname: this.fg.controls['companyname'].value,
          periodofexp: { name: this.fg.controls['periodofexp'].value },
        };
        await updateDoc(docRef, updateObject);
      }

      if (docId) {
        const docRef = doc(db, 'Users', docId);
        const currentData = (await getDoc(docRef)).data() || {};
        const updateObject = {
          ...currentData,
          question: {
            ...currentData.question,
            aboutcompany: {
              ...currentData.question?.aboutcompany,
              companyName: this.fg.controls['companyname'].value,
            },
            additionalinfo: {
              ...currentData.question?.additionalinfo,
              companySize: this.fg.controls['companySize'].value
            }
          }
        };
        await updateDoc(docRef, updateObject);
      }

      if (docIdNew) {
        this.postingDetails = await this.getUserDataFromFirestore('postingjob', docIdNew);
      }
      if (docId) {
        this.postingInfo = await this.getUserDataFromFirestore('Users', docId);
      }

      this.isDirty = false;
    } catch (error) {
      console.error('Error updating document in Firestore:', error);
    }
  }

  async onClickSavenew() {
    try {
      this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      this.authService.setAuthStatus(true);
      const docIdNew = localStorage.getItem('docidnew');
      const docId = localStorage.getItem('docid');
      await this.updateFormDataInFirestore(docIdNew, docId);
      this.isEditModeAbout = false;
      this.edit = !this.edit;
      this.spinnerService.stopSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
    } catch (error) {
      console.error('Error updating document in Firestore:', error);
    }
  }

  onFormChange() {
    this.isDirty = true;
  }
}


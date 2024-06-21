import { TemplateFormGroupService } from '../../form-groups/template-form-group.service';
import { Component, OnInit } from '@angular/core';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';
import { getFirestore, doc, getDoc, updateDoc } from 'firebase/firestore';
import { AsyncPipe, NgClass } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';

@Component({
  selector: 'app-first-template',
  templateUrl: './first-template.component.html',
  styleUrls: ['./first-template.component.scss'],
  standalone: true,
  imports: [AsyncPipe, MatProgressSpinnerModule, ReactiveFormsModule, NgClass]
})
export class FirstTemplateComponent implements OnInit {
  fg: FormGroup;
  edit: boolean = false;
  isEditMode: boolean = false
  info: any;
  isSpinning$: Observable<boolean>;

  constructor(private router:Router,
    private spinnerService: SpinnerService,
    private templateFormGroupService: TemplateFormGroupService,
    private authService: AuthService) { }

  async ngOnInit() {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.fg = this.templateFormGroupService.getFormGroup();
    const docid=localStorage.getItem('docid')
    this.info = await this.getUserDataFromFirestore('Users',docid);
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  OnClickExport() {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    const elementToPrint = document.getElementById('firstTemplate');
    html2canvas(elementToPrint, {scale:2}).then((canvas) => {
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 211, 298);
      pdf.save('myResume.pdf');
    })
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }

  backToChooseTemplate() {
    this.router.navigate([`${ApplicationRoutes.ChooseTemplate}`]);
  }

  patchForm() {
    if (this.info) {
      const formValues = {
        name: this.info?.name || this.fg.controls['name'].value || '',
        phone: this.info?.phone || this.fg.controls['phone'].value || '',
        email: this.info?.email || this.fg.controls['email'].value || '',
        linkedIn: this.info?.linkedIn || this.fg.controls['linkedIn'].value || '',
        city: this.info?.question?.location?.city || this.fg.controls['city'].value || '',
        jobTitle: this.info?.question?.desiredjob?.jobTitle || this.fg.controls['jobTitle'].value || '',
        objective: this.info?.resume?.objective || this.fg.controls['objective'].value || '',
        responsibilities: this.info?.resume?.responsibilities || this.fg.controls['responsibilities'].value || '',
        communication: this.info?.resume?.communication || this.fg.controls['communication'].value || '',
        leadership: this.info?.resume?.leadership || this.fg.controls['leadership'].value || '',
        month1: this.info?.resume?.month1 || this.fg.controls['month1'].value || '',
        from1: this.info?.resume?.from1 || this.fg.controls['from1'].value || '',
        to1: this.info?.resume?.to1 || this.fg.controls['to1'].value || '',
        month2: this.info?.resume?.month2 || this.fg.controls['month2'].value || '',
        from2: this.info?.resume?.from2 || this.fg.controls['from2'].value || '',
        to2: this.info?.resume?.to2 || this.fg.controls['to2'].value || '',
        level: this.info?.profile?.qualifications?.education?.level || this.fg.controls['level'].value || '',
        field: this.info?.profile?.qualifications?.education?.field || this.fg.controls['field'].value || '',
        language1: this.info?.profile?.qualifications?.language?.language1 || this.fg.controls['language1'].value || '',
        proficiency1: this.info?.profile?.qualifications?.language?.proficiency1 || this.fg.controls['proficiency1'].value || '',
        language2: this.info?.profile?.qualifications?.language?.language2 || this.fg.controls['language2'].value || '',
        proficiency2: this.info?.profile?.qualifications?.language?.proficiency2 || this.fg.controls['proficiency2'].value || '',
        jobtitle1: this.info?.profile?.qualifications?.recent?.jobtitle1 || this.fg.controls['jobtitle1'].value || '',
        company1: this.info?.profile?.qualifications?.recent?.company1 || this.fg.controls['company1'].value || '',
        jobtitle2: this.info?.profile?.qualifications?.recent?.jobtitle2 || this.fg.controls['jobtitle2'].value || '',
        company2: this.info?.profile?.qualifications?.recent?.company2 || this.fg.controls['company2'].value || '',
        skill1: this.info?.profile?.qualifications?.skills?.skill1 || this.fg.controls['skill1'].value || '',
        skill2: this.info?.profile?.qualifications?.skills?.skill2 || this.fg.controls['skill2'].value || '',
        skill3: this.info?.profile?.qualifications?.skills?.skill3 || this.fg.controls['skill3'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  onClickCancel() {
    this.isEditMode = false;
    this.edit = !this.edit;
  }

  toggleEdit() {
    this.isEditMode = true;
    this.edit = !this.edit;
    this.patchForm();
    this.isEditMode = true;  // Set isEditMode to true when entering edit mode
  }

  async onClickSavenew() {
    try {
      this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      this.authService.setAuthStatus(true);
      const docId = localStorage.getItem('docid');
      await this.updateFormDataInFirestore(docId);
      this.isEditMode = false;
      this.edit = !this.edit;
      this.spinnerService.stopSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
    } catch (error) {
      console.error('Error updating document in Firestore:', error);
    }
  }

  async updateFormDataInFirestore(docId: string) {
    try {
      const db = getFirestore();

      if (docId) {
        const docRef = doc(db, 'Users', docId);
        const currentData = (await getDoc(docRef)).data() || {};
        const updateObject = {
          ...currentData,
          name: this.fg.controls['name'].value,
          phone: this.fg.controls['phone'].value,
          linkedIn: this.fg.controls['linkedIn'].value,
          email: this.fg.controls['email'].value,
          profile: {
            ...currentData.profile,
            qualifications: {
              ...currentData.profile?.qualifications,
              education: {
                ...currentData.profile?.qualifications?.education,
                field: this.fg.controls['field'].value,
                level: this.fg.controls['level'].value,
              },
              language: {
                ...currentData.profile?.qualifications?.language,
                language1: this.fg.controls['language1'].value,
                proficiency1: this.fg.controls['proficiency1'].value,
                language2: this.fg.controls['language2'].value,
                proficiency2: this.fg.controls['proficiency2'].value,
              },
              recent: {
                ...currentData.profile?.qualifications?.recent,
                company1: this.fg.controls['company1'].value,
                jobtitle1: this.fg.controls['jobtitle1'].value,
                company2: this.fg.controls['company2'].value,
                jobtitle2: this.fg.controls['jobtitle2'].value,
              },
              skills: {
                ...currentData.profile?.qualifications?.skills,
                skill1: this.fg.controls['skill1'].value,
                skill2: this.fg.controls['skill2'].value,
                skill3: this.fg.controls['skill3'].value,
              },
            }
          },
          question: {
            ...currentData.question,
            desiredjob: {
              ...currentData.question?.desiredjob,
              jobTitle: this.fg.controls['jobTitle'].value,
            },
            location: {
              ...currentData.question?.location,
              city: this.fg.controls['city'].value,
            }
          },
          resume: {
            ...currentData.resume,
              objective: this.fg.controls['objective'].value,
              responsibilities: this.fg.controls['responsibilities'].value,
              communication: this.fg.controls['communication'].value,
              leadership: this.fg.controls['leadership'].value,
              month1: this.fg.controls['month1'].value,
              from1: this.fg.controls['from1'].value,
              to1: this.fg.controls['to1'].value,
              month2: this.fg.controls['month2'].value,
              from2: this.fg.controls['from2'].value,
              to2: this.fg.controls['to2'].value,
          },
        };
        await updateDoc(docRef, updateObject);
      }
      if (docId) {
        this.info = await this.getUserDataFromFirestore('Users', docId);
      }

    } catch (error) {
      console.error('Error updating document in Firestore:', error);
    }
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

}

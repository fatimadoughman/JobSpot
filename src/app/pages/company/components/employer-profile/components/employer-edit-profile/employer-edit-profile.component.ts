import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { MatDividerModule } from '@angular/material/divider';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { EmployerEditProfileFormGroupService } from '../../form-groups/employer-edit-profile-form-group.service';
import { doc, getDoc, getFirestore, updateDoc } from 'firebase/firestore';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-employer-edit-profile',
  templateUrl: './employer-edit-profile.component.html',
  styleUrls: ['./employer-edit-profile.component.scss'],
  standalone: true,
  providers: [MessageService],
  imports: [MatIcon, TextInputComponent, ReactiveFormsModule, MatDividerModule, ToastModule, AsyncPipe, MatProgressSpinnerModule],
})
export class EmployerEditProfileComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  companyInfo: any;
  isSpinning$: Observable<boolean>;

  constructor(
    private router: Router,
    private employerEditProfileFormGroupService: EmployerEditProfileFormGroupService,
    private messageService: MessageService,
    private spinnerService: SpinnerService,
  ) {
    super();
  }

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.fg = this.employerEditProfileFormGroupService.getFormGroup();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.companyInfo = data;
        this.patchForm();
        this.spinnerService.stopSpinner();
      }).catch((error) => {
        console.error(error);
        this.spinnerService.stopSpinner();
      });
    }
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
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

  patchForm() {
    if (this.companyInfo) {
      const formValues = {
        companyName: this.companyInfo?.question?.aboutcompany?.companyName || this.fg.controls['companyName'].value || '',
        website: this.companyInfo?.question?.additionalinfo?.website || this.fg.controls['website'].value || '',
        linkedIn: this.companyInfo?.question?.onlinepresence?.linkedIn || this.fg.controls['linkedIn'].value || '',
        phone: this.companyInfo?.phone || this.fg.controls['phone'].value || '',
        email: this.companyInfo?.email || this.fg.controls['email'].value || '',
        location: this.companyInfo?.question?.aboutcompany?.jobLocation || this.fg.controls['location'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  returntoprofile() {
    this.router.navigate([`${ApplicationRoutes.EmployerProfile}`]);
  }

  async updateFormDataInFirestore() {
    try {
      const db = getFirestore();
      const docId = localStorage.getItem('docid');
      if (docId) {
        const docRef = doc(db, 'Users', docId);
        const currentData = (await getDoc(docRef)).data() || {};
        const updateObject = {
          ...currentData,
          question: {
            ...currentData.question,
            email: this.fg.controls['email'].value,
            phone: this.fg.controls['phone'].value,
            aboutcompany: {
              ...currentData.question?.aboutcompany,
              companyName: this.fg.controls['companyName'].value,
              jobLocation: this.fg.controls['location'].value
            },
            onlinepresence: {
              ...currentData.question?.onlinepresence,
              linkedIn: this.fg.controls['linkedIn'].value,
            },
            additionalinfo: {
              ...currentData.question?.additionalinfo,
              website: this.fg.controls['website'].value,
            }
          }
        };
        await updateDoc(docRef, updateObject);
      }
      if (docId) {
        this.companyInfo = await this.getUserDataFromFirestore('Users', docId);
      }
      this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
      setTimeout(() => {
        this.router.navigate([`${ApplicationRoutes.EmployerProfile}`]);
      }, 3000);
    } catch (error) {
      console.error('Error updating document in Firestore:', error);
    }
  }


  onSave() {
    this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
    setTimeout(() => {
      this.router.navigate([`${ApplicationRoutes.EmployerProfile}`]);
    }, 3000);
  }
}

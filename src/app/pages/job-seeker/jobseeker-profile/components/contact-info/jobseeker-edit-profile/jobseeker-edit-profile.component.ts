import { Component, OnInit,} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { MatDividerModule } from '@angular/material/divider';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { JobseekerEditProfileFormGroupService } from '../form-groups/jobseeker-edit-profile-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { Observable } from 'rxjs';
import { doc, getDoc, getFirestore, updateDoc } from 'firebase/firestore';

@Component({
  selector: 'app-jobseeker-edit-profile',
  templateUrl: './jobseeker-edit-profile.component.html',
  styleUrls: ['./jobseeker-edit-profile.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,TextInputComponent,ReactiveFormsModule,MatDividerModule, ToastModule, AsyncPipe, MatProgressSpinnerModule],
})
export class jobseekerEditProfileComponent extends BaseComponent implements OnInit {
  fg:FormGroup;
  jobSeekerInfo: any;
  isSpinning$: Observable<boolean>;

  constructor(private router:Router,
    private jobseekereeditprofileservice:JobseekerEditProfileFormGroupService,
    private messageService: MessageService,
    private spinnerService: SpinnerService,
   ) {
    super();  }

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.fg = this.jobseekereeditprofileservice.getFormGroup();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.jobSeekerInfo = data;
        this.patchForm();
        this.spinnerService.stopSpinner();
      }).catch((error) => {
        console.error(error);
        this.spinnerService.stopSpinner();
      });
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

  patchForm() {
    if (this.jobSeekerInfo) {
      const name: string[] = this.jobSeekerInfo?.name.split(' ');
      const formValues = {
        firstname: name[0] || this.fg.controls['firstname'].value || '',
        lastname: name[1] || this.fg.controls['lastname'].value || '',
        phone: this.jobSeekerInfo?.phone || this.fg.controls['phone'].value || '',
        email: this.jobSeekerInfo?.email || this.fg.controls['email'].value || '',
        linkedIn: this.jobSeekerInfo?.linkedIn || this.fg.controls['linkedIn'].value || '',
        location: this.jobSeekerInfo?.question?.location?.city || this.fg.controls['location'].value || '',
      };
      this.fg.patchValue(formValues);
    }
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
          phone: this.fg.controls['phone'].value,
          email: this.fg.controls['email'].value,
          linkedIn: this.fg.controls['linkedIn'].value,
          name: this.fg.controls['firstname'].value + ' ' + this.fg.controls['lastname'].value,
          question: {
            ...currentData.question,
            location: {
              ...currentData.question?.location,
              city: this.fg.controls['location'].value,
            }
          }
        };
        await updateDoc(docRef, updateObject);
      }
      if (docId) {
        this.jobSeekerInfo = await this.getUserDataFromFirestore('Users', docId);
      }
      this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
      setTimeout(() => {
        this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
      }, 3000);
    } catch (error) {
      console.error('Error updating document in Firestore:', error);
    }
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;

  }

returntoprofile(){
  this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
}

}



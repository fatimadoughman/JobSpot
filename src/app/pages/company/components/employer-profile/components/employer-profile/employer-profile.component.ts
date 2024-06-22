import { EmployerProfileFormGroupService } from './../../form-groups/employer-profile-form-group.service';
import { AsyncPipe, NgStyle } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { Observable } from 'rxjs';
import { getStorage } from 'firebase/storage';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '@root/authentication/services/auth.service';
import { doc, getDoc, getFirestore, updateDoc } from 'firebase/firestore';

@Component({
  selector: 'app-employer-profile',
  templateUrl: './employer-profile.component.html',
  styleUrls: ['./employer-profile.component.scss'],
  standalone: true,
  imports: [MatDividerModule, MatIcon, NgStyle, ReactiveFormsModule, AsyncPipe, MatProgressSpinnerModule]
})
export class EmployerProfileComponent implements OnInit {
  storage = getStorage();
  fg: FormGroup;
  uploadedProfile: any;
  uploadedFile: any;
  profileLink: string;
  isEditMode: boolean = false;
  edit: boolean = false;
  isSpinning$: Observable<boolean>;
  companyInfo: any;
  profileUrl: string;

  constructor(private router: Router,
    private cdr: ChangeDetectorRef,
    private employerProfileFormGroupService: EmployerProfileFormGroupService,
    private spinnerService: SpinnerService,
    private authService: AuthService
  ) { }

  get imageExtensions() {
    return ['.jpeg', '.png', '.svg', '.jpg', '.webp'].join(', ');
  }

  async ngOnInit(): Promise<void> {
    const targetElement = document.getElementById('profile');
    if (targetElement) {
        targetElement.scrollIntoView({ block: 'end' });
    }
    this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
    this.fg = this.employerProfileFormGroupService.getFormGroup();
    const userId = localStorage.getItem('docid');
    if (userId) {
        this.companyInfo = await this.employerProfileFormGroupService.getUserDataFromFirestore('Users', userId);
        this.profileUrl = await this.employerProfileFormGroupService.getprofileUrl(this.companyInfo.profileUrl);
      }
    this.patchForm();
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
}

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  patchForm() {
    if (this.companyInfo) {
      const formValues = {
        companyName: this.companyInfo?.question?.aboutcompany?.companyName || this.fg.controls['companyName'].value || '',
        // profilePhoto: this.companyInfo?.question?.profileUrl || this.fg.controls['profilePhoto'].value || '',
        email: this.companyInfo?.email || this.fg.controls['email'].value || '',
        websiteLink: this.companyInfo?.question?.additionalinfo?.website || this.fg.controls['websiteLink'].value || '',
        linkedIn: this.companyInfo?.question?.onlinepresence?.linkedIn || this.fg.controls['linkedIn'].value || '',
        location: this.companyInfo?.question?.aboutcompany?.jobLocation || this.fg.controls['location'].value || '',
        desc: this.companyInfo?.question?.additionalinfo?.description || this.fg.controls['desc'].value || '',
        founded: this.companyInfo?.question?.aboutcompany?.yearFounded || this.fg.controls['founded'].value || '',
        domain: this.companyInfo?.question?.aboutcompany?.jobDomain || this.fg.controls['domain'].value || '',
        size: this.companyInfo?.question?.additionalinfo?.companySize || this.fg.controls['size'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  async onProfileUploaded(event: any) {
    this.uploadedProfile = event.target.files[0];
    if (!this.uploadedProfile) {
      console.error('No file selected for upload.');
      return;
    }

    try {
      this.profileUrl = await this.employerProfileFormGroupService.addLogoToPostingJobCollection(this.uploadedProfile);
      // this.profileUrl = await this.jobSeekerProfilePhotoFormGroupService.getProfileUrl(this.uploadedProfile);
      console.log(this.profileUrl)
      this.cdr.detectChanges();
      const reader = new FileReader();
      reader.onload = (e) => {
        this.profileLink = e.target.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(this.uploadedProfile);
    } catch (error) {
      console.error('Error uploading profile:', error);
    }

    this.onDeleteSelectedFile();
  }

  onDeleteSelectedFile() {
    this.uploadedFile = null;
  }

  editinfo(){
    this.router.navigate([`${ApplicationRoutes.EmployerEditProfile}`]);
  }

  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
  }

  onClickCancel() {
    this.isEditMode = false;
    this.edit = !this.edit;
  }

  toggleEdit() {
    this.isEditMode = true;
    this.edit = !this.edit;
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
          question: {
            ...currentData.question,
            aboutcompany: {
              ...currentData.question?.aboutcompany,
              yearFounded: this.fg.controls['founded'].value,
              jobDomain: this.fg.controls['domain'].value
            },
            additionalinfo: {
              ...currentData.question?.additionalinfo,
              description: this.fg.controls['desc'].value,
              companySize: this.fg.controls['size'].value
            }
          }
        };
        await updateDoc(docRef, updateObject);
      }
      if (docId) {
        this.companyInfo = await this.getUserDataFromFirestore('Users', docId);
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

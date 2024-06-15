import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { RecentFormGroupService } from '../../form-groups/recent-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { AuthService } from '@root/authentication/services/auth.service';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

@Component({
  selector: 'app-recentexp',
  templateUrl: './recentexp.component.html',
  styleUrls: ['./recentexp.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,DialogModule,ButtonModule,ReactiveFormsModule,MatDivider,TextInputComponent,
    ToastModule, AsyncPipe, MatProgressSpinnerModule]
})
export class RecentexpComponent extends  BaseComponent implements OnInit {
  fg:FormGroup;
  visible: boolean = false;
  userId : string;
  isSpinning$: Observable<boolean>;
  recentInfo: any;

  constructor(
    private recentformgroupservice:RecentFormGroupService,
    private messageService: MessageService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService ) { super();  }

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.recentformgroupservice.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.recentInfo = data;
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
    if (this.recentInfo) {
      const formValues = {
        jobtitle1: this.recentInfo.profile.qualifications.recent?.jobtitle1 || this.fg.controls['jobtitle1'].value || '',
        company1: this.recentInfo.profile.qualifications.recent?.company1 || this.fg.controls['company1'].value || '',
        jobtitle2: this.recentInfo.profile.qualifications.recent?.jobtitle2 || this.fg.controls['jobtitle2'].value || '',
        company2: this.recentInfo.profile.qualifications.recent?.company2 || this.fg.controls['company2'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  async save() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.recentformgroupservice.addFormDataToFirestore(userData);
        this.visible=false;
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.recentInfo = data;
            this.patchForm();
            this.spinnerService.stopSpinner();
          }).catch((error) => {
            console.error(error);
            this.spinnerService.stopSpinner();
          });
        }
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.cdr.detectChanges();
      }
    } else {
      this.cdr.detectChanges();
    }
  }

  showDialog() {
    this.visible = true;
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  cancel(){
    this.visible=false;
  }

 delete(){
  this.visible=false;
  this.messageService.add({ key: 'bc', severity: 'error', summary: 'Attention!', detail: 'Your recent work experience has been deleted.' });
 }

}



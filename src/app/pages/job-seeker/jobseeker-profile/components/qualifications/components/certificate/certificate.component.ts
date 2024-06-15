import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { CertificateService } from '../../form-groups/certificate-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { AuthService } from '@root/authentication/services/auth.service';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.component.html',
  styleUrls: ['./certificate.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[ReactiveFormsModule,MatDivider,ButtonModule,DialogModule,TextInputComponent, ToastModule,
    AsyncPipe, MatProgressSpinnerModule
  ]
})
export class CertificateComponent extends  BaseComponent implements OnInit {
  fg:FormGroup;
  visible: boolean = false;
  userId : string;
  isSpinning$: Observable<boolean>;
  certificateInfo: any;
  
  constructor(
    private certificateformgroupservice:CertificateService,
    private messageService: MessageService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService) { super();  }
      
  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.certificateformgroupservice.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.certificateInfo = data;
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
    if (this.certificateInfo) {
      const formValues = {
        certificate1: this.certificateInfo.profile.qualifications.certificate?.certificate1 || this.fg.controls['certificate1'].value || '',
        certificate2: this.certificateInfo.profile.qualifications.certificate?.certificate2 || this.fg.controls['certificate2'].value || '',
        certificate3: this.certificateInfo.profile.qualifications.certificate?.certificate3 || this.fg.controls['certificate3'].value || '',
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
        await this.certificateformgroupservice.addFormDataToFirestore(userData);
        this.visible=false;
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.certificateInfo = data;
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

  saveandopenagain(){
    this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
     this.visible=true;
   }
}

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MatDivider } from '@angular/material/divider';
import { CheckboxModule } from 'primeng/checkbox';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { JobtypesService } from '../../form-groups/jobtypes-form-group.service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '@root/authentication/services/auth.service';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

@Component({
    selector: 'app-jobtypes',
    templateUrl: './jobtypes.component.html',
    styleUrls: ['./jobtypes.component.scss'],
    standalone: true,
    providers: [MessageService],
    imports: [ButtonModule, DialogModule, TextInputComponent,MatDivider,ReactiveFormsModule,
      CheckboxModule, ToastModule, AsyncPipe, MatProgressSpinnerModule]
})
export class jobtypesComponent extends  BaseComponent implements OnInit {
  fg:FormGroup;
  visible: boolean = false;
  userId : string;
  jobtypesInfo: any;
  isSpinning$: Observable<boolean>;

  constructor(
    private jobtypesservice:JobtypesService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService) {  super();  }
        
  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.jobtypesservice.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.jobtypesInfo = data;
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
    if (this.jobtypesInfo) {
      const formValues = {
        fullTime: this.jobtypesInfo.profile.jobPreferences.jobTypes?.fullTime || this.fg.controls['fullTime'].value || '',
        partTime: this.jobtypesInfo.profile.jobPreferences.jobTypes?.partTime || this.fg.controls['partTime'].value || '',
        internship: this.jobtypesInfo.profile.jobPreferences.jobTypes?.internship || this.fg.controls['internship'].value || '',
        contract: this.jobtypesInfo.profile.jobPreferences.jobTypes?.contract || this.fg.controls['contract'].value || '',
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
        await this.jobtypesservice.addFormDataToFirestore(userData);
        this.visible=false;
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.jobtypesInfo = data;
            this.patchForm();
            this.spinnerService.stopSpinner();
          }).catch((error) => {
            console.error(error);
            this.spinnerService.stopSpinner();
          });
        }
        this.getSelectedJobTypes();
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

  getSelectedJobTypes(): string {
    const jobTypes = [];
    const jobPreferences = this.jobtypesInfo?.profile?.jobPreferences?.jobTypes;

    if (jobPreferences?.fullTime  && jobPreferences?.fullTime !='') {
        jobTypes.push('Full Time');
    }
    if (jobPreferences?.partTime && jobPreferences?.partTime !='') {
        jobTypes.push('Part Time');
    }
    if (jobPreferences?.internship  && jobPreferences?.internship !='') {
        jobTypes.push('Internship');
    }
    if (jobPreferences?.contract  && jobPreferences?.contract !='') {
        jobTypes.push('Contract');
    }

    return jobTypes.join(' - ');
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

}


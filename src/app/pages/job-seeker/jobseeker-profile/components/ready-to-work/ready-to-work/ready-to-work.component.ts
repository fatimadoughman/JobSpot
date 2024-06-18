import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SelectButtonModule } from 'primeng/selectbutton';
import { CalendarModule } from 'primeng/calendar';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ReadyToWorkFormGroupService } from '../form-groups/ready-to-work-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { AuthService } from '@root/authentication/services/auth.service';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

@Component({
  selector: 'app-ready-to-work',
  templateUrl: './ready-to-work.component.html',
  styleUrls: ['./ready-to-work.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,SelectButtonModule,ReactiveFormsModule,CalendarModule, ToastModule,
    AsyncPipe, MatProgressSpinnerModule
  ]
})
export class ReadyToWorkComponent extends BaseComponent implements OnInit  {
  fg: FormGroup;
  showErrorMessage = false;
  visibile:boolean=false;
  minDate: Date = new Date();
  userId : string;
  isSpinning$: Observable<boolean>;
  minPayInfo: any;
  stateOptions: any[] = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' }
  ];

  constructor(private router:Router,
    private readytowork:ReadyToWorkFormGroupService,
    private messageService: MessageService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService) { super();}

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.readytowork.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.minPayInfo = data;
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
    if (this.minPayInfo) {
      const formValues = {
        readytowork: this.minPayInfo.profile.readyToWork.readyToWork?.readytowork || this.fg.controls['readytowork'].value || '',
        dateofbeingready: this.minPayInfo.profile.readyToWork.readyToWork?.dateofbeingready || this.fg.controls['dateofbeingready'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  async save() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = {
          readytowork: this.fg.get('readytowork').value,
          dateofbeingready: this.formatDate(new Date(this.fg.get('dateofbeingready').value)),
        };
        await this.readytowork.addFormDataToFirestore(userData);
        this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
        setTimeout(() => {
           this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
        }, 3000);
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

  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  }

  returntoprofile(){
    this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }
cancel(){
  this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
}

onShowCalendar() {
  const targetElement = document.getElementById('down')
    if (targetElement) {
      targetElement.scrollIntoView({ block: "start" });
    }
}
}

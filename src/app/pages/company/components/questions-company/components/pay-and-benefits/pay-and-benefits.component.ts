import { PayAndBenefitsFormGroupService } from '../../form-groups/pay-and-benefits-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, FormArray, FormsModule, } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { CompanyNameService } from '../../services/company-name.service';
import { AsyncPipe } from '@angular/common';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

@Component({
  selector: 'app-pay-and-benefits',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, ReactiveFormsModule, CheckboxModule, DropdownModule,FormsModule,
    AsyncPipe, MatProgressBarModule],
  templateUrl: './pay-and-benefits.component.html',
  styleUrl: './pay-and-benefits.component.scss'
})
export class PayAndBenefitsComponent extends BaseComponent implements OnInit {
  isSpinning$: Observable<boolean>;
  fg: FormGroup;
  companyName$: Observable<string>;
  showErrorMessage = false;
  userId : string;
  payandBenefitsInfo: any;
  paymentUnit: {name: string}[] = [
    { name: 'per year' },
    { name: 'per month'},
    { name: 'per week' },
    { name: 'per day' },
    { name: 'per hour' }
  ];

  constructor(private router: Router,
    private payAndBenefitsFormGroupService: PayAndBenefitsFormGroupService,
    private companyNameService: CompanyNameService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService) { super(); }

  ngOnInit(): void {

    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.companyName$ = this.companyNameService.getCompanyNameObservable();
    this.fg = this.payAndBenefitsFormGroupService.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.payandBenefitsInfo = data;
        // this.patchForm();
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

  // patchForm() {
  //   if (this.payandBenefitsInfo) {
  //     const formValues = {
  //       fullTime: this.payandBenefitsInfo.profile.jobPreferences.jobTypes?.fullTime || this.fg.controls['fullTime'].value || '',
  //       partTime: this.payandBenefitsInfo.profile.jobPreferences.jobTypes?.partTime || this.fg.controls['partTime'].value || '',
  //       internship: this.payandBenefitsInfo.profile.jobPreferences.jobTypes?.internship || this.fg.controls['internship'].value || '',
  //       contract: this.payandBenefitsInfo.profile.jobPreferences.jobTypes?.contract || this.fg.controls['contract'].value || '',
  //     };
  //     this.fg.patchValue(formValues);
  //   }
  // }

  async onClickNext() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.payAndBenefitsFormGroupService.addFormDataToFirestore(userData);
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.payandBenefitsInfo = data;
            // this.patchForm();
            this.spinnerService.stopSpinner();
          }).catch((error) => {
            console.error(error);
            this.spinnerService.stopSpinner();
          });
        }
        this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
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

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  handleCheckboxChange(event: any, index?: number) {
    const control = this.fg.controls.benefits as FormArray;
    if (index !== undefined) {
      control.at(index).setValue(event.checked);
    } else {
      this.fg.controls.others.setValue(event.checked);
    }
  }

  onClickBack(){
    this.router.navigate([`${ApplicationRoutes.OnlinePresence}`]);
  }


}

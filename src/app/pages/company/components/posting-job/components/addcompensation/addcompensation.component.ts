import { CUSTOM_ELEMENTS_SCHEMA, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CompensationFormGroupService } from '../../form-group/compensation-form-group.service';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';
import { AuthService } from '@root/authentication/services/auth.service';
import { ValidatorFormDirective } from '@root/shared/automatic-form-validation/components/validator-parent-form.directive';
import { SubmissionValidationTriggerDirective } from '@root/shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { FormControlContainerValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-container-validator.directive';
import { FormControlValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-validator.directive';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-addcompensation',
  templateUrl: './addcompensation.component.html',
  styleUrls: ['./addcompensation.component.scss'],
  standalone:true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports:[ReactiveFormsModule,DropdownModule,TextInputComponent, ValidatorFormDirective, SubmissionValidationTriggerDirective,
     FormControlContainerValidatorDirective, FormControlValidatorDirective, AsyncPipe, MatProgressSpinnerModule],
})
export class AddcompensationComponent implements OnInit {
fg:FormGroup;
showMinMaxInputs: boolean = false;
isPayTypeSingle: boolean = true;
  showErrorMessage: boolean;
  userId: string;
  isSpinning$: Observable<boolean>;

  constructor( private copmenstaionformgroup:CompensationFormGroupService,
    private router:Router,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService ) { }

    ngOnInit(): void {

      this.authservice.authStatusChanged$.subscribe(isAuthenticated => {
  if (!isAuthenticated) {
    this.router.navigate([ApplicationRoutes.Login]);
  }
    });
  this.fg = this.copmenstaionformgroup.getFormGroup();
  this.userId = this.authservice.getUserId();
  this.authservice.checkAuthOnInit();

  }
  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

 typeofpay=[
      { name: 'Single Amount', value: 'single' },
      { name: 'Range (Min-Max)', value: 'range' }]
  rate = [
        { name: 'per-hour', value: 'hourly' },
        { name: 'per-day', value: 'daily' },
        { name: 'per-week', value: 'weekly' },
        { name: 'per-month', value: 'monthly' },
        { name: 'per-year', value: 'yearly' },
      ];


  async showreview(){
  if (this.fg.valid) {
    try {
      this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      this.authservice.setAuthStatus(true);
      const userData = this.fg.value;
      await this.copmenstaionformgroup.addFormDataToFirestore(userData);
      console.log('User data added to Firestore successfully');
      this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
        this.copmenstaionformgroup.createNotification()
        this.copmenstaionformgroup.createNotification1()
      this.spinnerService.stopSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
    } catch (error) {
      console.error('Error adding document to Firestore:', error);
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  } else {
    this.showErrorMessage = true;
    this.cdr.detectChanges();
  }

  this.router.navigate([`${ApplicationRoutes.ReviewJob}`]);
}

async onClickFinish() {
  if (this.fg.valid) {
    try {
      this.spinnerService.startSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
      this.authservice.setAuthStatus(true);
      const userData = this.fg.value;
      await this.copmenstaionformgroup.addFormDataToFirestore(userData);
      console.log('User data added to Firestore successfully');
      this.copmenstaionformgroup.createNotification()
      this.copmenstaionformgroup.createNotification1()
      this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
      this.spinnerService.stopSpinner();
                  this.isSpinning$ = this.spinnerService.getSpinner();
    } catch (error) {
      console.error('Error adding document to Firestore:', error);
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  } else {
    this.showErrorMessage = true;
    this.cdr.detectChanges();
  }
}

onPayTypeChange(event: any) {
  this.isPayTypeSingle = event.value.value === 'single';
  this.cdr.detectChanges();
}

}

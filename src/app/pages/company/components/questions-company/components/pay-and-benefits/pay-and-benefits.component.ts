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
import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
  selector: 'app-pay-and-benefits',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, ReactiveFormsModule, CheckboxModule, DropdownModule,FormsModule,
    AsyncPipe, MatProgressBarModule, MatCheckboxModule],
  templateUrl: './pay-and-benefits.component.html',
  styleUrl: './pay-and-benefits.component.scss'
})
export class PayAndBenefitsComponent extends BaseComponent implements OnInit {
  isSpinning$: Observable<boolean>;
  fg: FormGroup;
  companyName$: Observable<string>;
  isOthers: boolean;
  showErrorMessage = false;
  paymentUnit: {name: string}[] = [
    { name: 'per year' },
    { name: 'per month'},
    { name: 'per week' },
    { name: 'per day' },
    { name: 'per hour' }
  ];
  benefitOptions: string[] = [
    'Health insurance',
    'Team summits',
    'Commuter benefits',
    'Performance bonus'
  ];


  selectedBenefits: boolean[] = [false, false, false, false]; // Initialize with false for each checkbox


  toggleCheckbox(index: number): void {
    this.selectedBenefits[index] = !this.selectedBenefits[index];
    console.log('Selected Benefits:', this.selectedBenefits);
  }

  constructor(private router: Router,
    private payAndBenefitsFormGroupService: PayAndBenefitsFormGroupService,
    private companyNameService: CompanyNameService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService) {
      super();

    }


  ngOnInit(): void {
    this.companyName$ = this.companyNameService.getCompanyNameObservable();
    this.fg = this.payAndBenefitsFormGroupService.getFormGroup();
    this.fg.addControl('others', new FormControl(false));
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



  async onClickNext() {
    if (this.fg.valid) {
      try {

        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const { minPay, paymentUnit } = this.fg.value;
        const selectedValues = this.benefitOptions.filter((_, index) => this.selectedBenefits[index]);

        const userData = {
          minPay,
          paymentUnit,
          benefits: selectedValues
        };
        await this.payAndBenefitsFormGroupService.addFormDataToFirestore(userData);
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

  onClickBack(){
    this.router.navigate([`${ApplicationRoutes.OnlinePresence}`]);
  }


}

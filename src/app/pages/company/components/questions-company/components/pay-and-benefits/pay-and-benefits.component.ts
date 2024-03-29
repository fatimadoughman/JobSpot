import { PayAndBenefitsFormGroupService } from '../../form-groups/pay-and-benefits-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { CompanyNameService } from '../../services/company-name.service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';

@Component({
  selector: 'app-pay-and-benefits',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, ReactiveFormsModule, CheckboxModule, DropdownModule, AsyncPipe],
  templateUrl: './pay-and-benefits.component.html',
  styleUrl: './pay-and-benefits.component.scss'
})
export class PayAndBenefitsComponent extends BaseComponent implements OnInit {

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
  benefitOptions: {label: string, value: string}[] = [
    { label: 'Health insurance', value: 'Health insurance' },
    { label: 'Life insurance', value: 'Life insurance' },
    { label: 'Dental/Vision insurance', value: 'Dental/Vision insurance' },
    { label: 'Retirement/401(K)', value: 'Retirement/401(K)' }
  ];

  constructor(private router: Router,
    private payAndBenefitsFormGroupService: PayAndBenefitsFormGroupService,
    private companyNameService: CompanyNameService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.companyName$ = this.companyNameService.getCompanyNameObservable();
    this.fg = this.payAndBenefitsFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  handleCheckboxChange(event: any) {
    this.isOthers = event.checked.length;
  }

  onClickNext() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickBack(){
    this.router.navigate([`${ApplicationRoutes.AdditionalInfo}`]);
  }

}

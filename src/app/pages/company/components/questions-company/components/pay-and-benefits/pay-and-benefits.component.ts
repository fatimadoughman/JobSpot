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
    { label: 'Team summits', value: 'Team summits' },
    { label: 'Commuter benefits', value: 'Commuter benefits' },
    { label: 'Performance bonus', value: 'Performance bonus' }
  ];

  constructor(private router: Router,
    private payAndBenefitsFormGroupService: PayAndBenefitsFormGroupService,
    private companyNameService: CompanyNameService,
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

  async onClickNext() {
    if (this.fg.valid) {
      try {
        const userData = this.fg.value;
        await this.payAndBenefitsFormGroupService.addFormDataToFirestore(userData);
        this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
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

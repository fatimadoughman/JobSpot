import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { CompanyNameService } from '../../services/company-name.service';
import { AdditionalInfoFormGroupService } from '../../form-groups/additional-info-form-group.service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { InputTextareaModule } from 'primeng/inputtextarea';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-additional-info',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, AsyncPipe, ReactiveFormsModule, InputTextareaModule,
    MatProgressBarModule, AsyncPipe],
  templateUrl: './additional-info.component.html',
  styleUrl: './additional-info.component.scss'
})
export class AdditionalInfoComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  companyName$: Observable<string>;
  showErrorMessage = false;
  isSpinning$: Observable<boolean>;

  constructor(private router: Router,
    private additionalInfoFormGroupService: AdditionalInfoFormGroupService,
    private companyNameService: CompanyNameService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService) {
      super();
    }

  ngOnInit(): void {
    this.companyName$ = this.companyNameService.getCompanyNameObservable();
    this.fg = this.additionalInfoFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  async onClickNext() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.additionalInfoFormGroupService.addFormDataToFirestore(userData);
        this.router.navigate([`${ApplicationRoutes.OnlinePresence}`]);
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
    this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
  }
}

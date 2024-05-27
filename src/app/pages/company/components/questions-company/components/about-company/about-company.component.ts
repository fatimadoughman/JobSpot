import { AsyncPipe } from '@angular/common';
import { CompanyNameService } from './../../services/company-name.service';
import { AboutCompanyFormGroupService } from '../../form-groups/about-company-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-about-company',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, MatProgressBarModule, AsyncPipe],
  templateUrl: './about-company.component.html',
  styleUrl: './about-company.component.scss'
})
export class AboutCompanyComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  showErrorMessage = false;
  isSpinning$: Observable<boolean>;

  constructor(private router: Router,
    private aboutCompanyFormGroupService: AboutCompanyFormGroupService,
    private companyNameService: CompanyNameService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.aboutCompanyFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    if (key == 'companyName') {
      this.companyNameService.setCompanyName(this.fg.value.companyName);
    }
    return this.fg.controls[key] as FormControl;
  }

  async onClickNext() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.aboutCompanyFormGroupService.addFormDataToFirestore(userData);
        this.router.navigate([`${ApplicationRoutes.AdditionalInfo}`]);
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
}

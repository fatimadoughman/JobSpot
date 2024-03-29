import { CompanyNameService } from './../../services/company-name.service';
import { AboutCompanyFormGroupService } from '../../form-groups/about-company-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';

@Component({
  selector: 'app-about-company',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent],
  templateUrl: './about-company.component.html',
  styleUrl: './about-company.component.scss'
})
export class AboutCompanyComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  showErrorMessage = false;

  constructor(private router: Router,
    private aboutCompanyFormGroupService: AboutCompanyFormGroupService,
    private companyNameService: CompanyNameService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,) {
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

  onClickNext() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.AdditionalInfo}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }
}

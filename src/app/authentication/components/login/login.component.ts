import { UserRoleService } from './../../services/user-role.service';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { Router, RouterModule } from '@angular/router';
import { LoginFormGroupService } from '@root/authentication/form-groups/login-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { FormControlContainerValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-container-validator.directive';
import { SubmissionValidationTriggerDirective } from '@root/shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { ValidatorFormDirective } from '@root/shared/automatic-form-validation/components/validator-parent-form.directive';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports:[MatTabsModule, FormsModule, ReactiveFormsModule, NgClass, RouterModule,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet]
})
export class LoginComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  hide = true;
  role: string = 'Job Seeker';
  showErrorMessage = false;
  labelName: string = 'Full Name';

  constructor(private router: Router,
    private loginFormGroupService: LoginFormGroupService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,
    private userRoleService: UserRoleService ) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.loginFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickSignUp(){
  this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }

  onTabChange(event: any){
    const activeTabIndex = event.index;
    if (activeTabIndex) {
      this.labelName = 'Company Name';
      this.role = 'Company';
      this.userRoleService.setUserRole(this.role);
    } else {
      this.labelName = 'Full Name';
      this.role = 'Job Seeker';
      this.userRoleService.setUserRole(this.role);
    }
  }

  onSubmitted(){
    if (this.fg.valid) {
      // this.authenticationService.login(this.fg.value);
      if (this.role === 'Job Seeker') {
        this.router.navigate([`${ApplicationRoutes.LocationJobSeeker}`]);
      } else {
        this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
      }
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
    
  }
}

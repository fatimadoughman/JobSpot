import { GoogleSigninButtonModule } from '@abacritt/angularx-social-login';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { LoginFormGroupService } from '@root/authentication/form-groups/login-form-group.service';
import { BaseComponent } from '@root/core/base-component/base-component';
import { FormControlContainerValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-container-validator.directive';
import { SubmissionValidationTriggerDirective } from '@root/shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { ValidatorFormDirective } from '@root/shared/automatic-form-validation/components/validator-parent-form.directive';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports:[MatTabsModule, FormsModule, GoogleSigninButtonModule, ReactiveFormsModule, NgClass,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective, MatCheckboxModule,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet]
})
export class LoginComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  hide = true;
  showErrorMessage = false;
  checked = false;

  constructor(private router: Router,
    private loginFormGroupService: LoginFormGroupService,
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.loginFormGroupService.getFormGroup();
    // this.socialAuthService.authState.subscribe((user) => {
    //   console.log(user)
    // });
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onSubmitted() {
    if (this.fg.valid) {
      // this.authenticationService.login(this.fg.value);
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }
      
  onClickSignUp(){
  this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.SignUp}`]);
  }
}

import { ChangeDetectorRef, Component, OnInit, } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatTabsModule} from '@angular/material/tabs';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SocialAuthService, GoogleSigninButtonModule } from '@abacritt/angularx-social-login';
import { SignUpFormGroupService } from '@root/authentication/form-groups/sign-up-form-group.service';
import { BaseComponent } from '@root/core/base-component/base-component';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormControlContainerValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-container-validator.directive';
import { SubmissionValidationTriggerDirective } from '@root/shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { ValidatorFormDirective } from '@root/shared/automatic-form-validation/components/validator-parent-form.directive';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  standalone: true,
  imports:[MatTabsModule, FormsModule, GoogleSigninButtonModule, ReactiveFormsModule, NgClass,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet]
})

export class SignUpComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  hide = true;
  showErrorMessage = false;

  constructor(private router: Router,
    private signUpFormGroupService: SignUpFormGroupService,
    private cdr: ChangeDetectorRef,
    private socialAuthService: SocialAuthService) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.signUpFormGroupService.getFormGroup();
    this.socialAuthService.authState.subscribe((user) => {
      console.log(user)
    });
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
      
  onClickLogin(){
  this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.Login}`]);
  }

}
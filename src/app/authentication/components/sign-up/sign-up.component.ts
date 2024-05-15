import { ChangeDetectorRef, Component, OnInit, } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatTabsModule} from '@angular/material/tabs';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SignUpFormGroupService } from '@root/authentication/form-groups/sign-up-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormControlContainerValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-container-validator.directive';
import { SubmissionValidationTriggerDirective } from '@root/shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { ValidatorFormDirective } from '@root/shared/automatic-form-validation/components/validator-parent-form.directive';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { UserRoleService } from '@root/authentication/services/user-role.service';
import { getAuth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  standalone: true,
  imports:[MatTabsModule, FormsModule, ReactiveFormsModule, NgClass, RouterModule,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet,ToastModule],
  providers: [MessageService],
})

export class SignUpComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  hide = true;
  role: string = 'Job Seeker';
  showErrorMessage = false;
  labelName: string = 'Full Name';
  auth = getAuth();
  constructor(private router: Router,
    private signUpFormGroupService: SignUpFormGroupService,
    private cdr: ChangeDetectorRef,
    private userRoleService: UserRoleService,
    private messageService: MessageService
    ) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.signUpFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickLogin(){
  this.router.navigate([`${ApplicationRoutes.Login}`]);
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

  async onSubmitted() {
    if (this.fg.valid) {
      try {
        const signInMethods = await fetchSignInMethodsForEmail(this.auth, this.fg.get('email').value);
        if (signInMethods.length == 0) {
          const userCredential = await createUserWithEmailAndPassword(this.auth, this.fg.get('email').value, this.fg.get('password').value);
          const user = userCredential.user;
          if (this.role === 'Job Seeker') {
            this.router.navigate([`${ApplicationRoutes.LocationJobSeeker}`]);
          } else {
            this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
          }
        }
      } catch (error) {
        this.messageService.add({ key:'bc', severity: 'error', summary: 'Error!', detail: 'This email is already in use.'  })
        setTimeout(() => {
        this.router.navigate([`${ApplicationRoutes.Login}`]);
       },2000);
      }
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }


}

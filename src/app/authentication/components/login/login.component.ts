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
import 'firebase/auth';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { AuthService } from '@root/authentication/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [MatTabsModule, FormsModule, ReactiveFormsModule, NgClass, RouterModule,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet,ToastModule],
    providers: [MessageService],
})
export class LoginComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  hide = true;
  role: string = 'Job Seeker';
  showErrorMessage = false;
  labelName: string = 'Full Name';

  constructor(private router: Router,
    private loginFormGroupService: LoginFormGroupService,
    private cdr: ChangeDetectorRef,
    private userRoleService: UserRoleService,
    private messageService: MessageService,
    private authservice:AuthService
    ) {
    super();
  }

  ngOnInit(): void {
    this.fg = this.loginFormGroupService.getFormGroup();
    this.authservice.checkAuthOnInit();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickSignUp() {
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }

  onTabChange(event: any) {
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
  notauth(){
    this.authservice.setAuthStatus(false)
    this.router.navigate([`${ApplicationRoutes.Empty}`]);
  }



  async onSubmitted() {
    if (this.fg.valid) {
      try {
        const email = this.fg.value.email;
        const password = this.fg.value.password;
        const auth = getAuth();
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const token = await user.getIdToken();
        const userId = user.uid;
        const userData = await this.authservice.getUserDataFromFirestore(userId);

        if (userData) {
          const role = userData.type;
          await this.authservice.signIn(token, userId);

          if (role === 'Job Seeker') {
            this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
          } else {
            this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
          }
        } else {
          this.messageService.add({ key: 'bc', severity: 'warn', summary: 'Attention!', detail: `User data not found!` });
        }
      } catch (error) {
        this.messageService.add({ key: 'bc', severity: 'warn', summary: 'Attention!', detail: `Invalid email or password!` });
      }
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }

  }





}

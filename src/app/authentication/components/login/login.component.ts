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
import { doc, getDoc, getFirestore } from 'firebase/firestore';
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

  async getUserDataFromFirestore(userId: string): Promise<any | null> {
    try {
      const db = getFirestore();
      const docRef = doc(db, "Users", userId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        console.log(docSnap)
        return docSnap.data();
      } else {
        console.log("No such document!");
        return null;
      }
    } catch (error) {
      console.error("Error getting user data:", error);
      return null;
    }
  }

  async onSubmitted() {
    if (this.fg.valid) {
      const email = this.fg.value.email;
      const password = this.fg.value.password;
      const auth = getAuth();
      signInWithEmailAndPassword(auth, email, password)
        .then(async userCredential => {
          // const token = await userCredential.user.getIdToken();
          // const token = localStorage.getItem('authToken');
          // const userId = localStorage.getItem('userId');
          // const userId = userCredential.user.uid;
          // localStorage.setItem('userId', userId);

          // Retrieve the docId from local storage
          // const docId = localStorage.getItem('docId');

          const userData = await this.getUserDataFromFirestore(userCredential.user.uid);
          const type = userData.type;
          console.log("User type:", type);
          this.subscriptions.add(this.userRoleService.getUserRole().subscribe( role =>{
            if (type === role) {
              this.authservice.setAuthStatus(true);
              if (role === 'Job Seeker') {
                this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
              } else {
                this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
              }
            }else{
              this.messageService.add({ key: 'bc', severity: 'warn', summary: 'Attention!', detail: `Wrong account type. Try again.` });
            }
          }));
        })

        .catch(() => {
          this.messageService.add({ key: 'bc', severity: 'warn', summary: 'Attention!', detail: `Invalid email or password!` });
        });
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }



}

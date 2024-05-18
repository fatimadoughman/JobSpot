import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output, } from '@angular/core';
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
import { addDoc, collection, getFirestore } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';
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
  @Output() authStatusChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  constructor(private router: Router,
    private signUpFormGroupService: SignUpFormGroupService,
    private cdr: ChangeDetectorRef,
    private userRoleService: UserRoleService,
    private messageService: MessageService,
    private authService: AuthService
    ) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.signUpFormGroupService.getFormGroup();
    this.authService.checkAuthOnInit();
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
      // this.userRoleService.setUserRole(this.role);
    } else {
      this.labelName = 'Full Name';
      this.role = 'Job Seeker';
      // this.userRoleService.setUserRole(this.role);
    }
    this.cdr.detectChanges()
  }
  notauth(){
    this.authService.setAuthStatus(false)
    this.router.navigate([`${ApplicationRoutes.Empty}`]);
  }

  async onSubmitted() {
     if (this.fg.valid) {
       try {
         const signInMethods = await fetchSignInMethodsForEmail(this.auth, this.fg.get('email').value);
         if (signInMethods.length == 0) {
           const userCredential = await createUserWithEmailAndPassword(this.auth, this.fg.get('email').value, this.fg.get('password').value);
           const user = userCredential.user;
           const token = await user.getIdToken();
           localStorage.setItem('authToken', token);
           const userId = user.uid;
           localStorage.setItem('userId', userId);
           const userData = {
             email: user.email,
             uid: user.uid,
             type: this.role,
             name: this.fg.get('fullName').value,
             password: this.fg.get('password').value,
           };
           const db = getFirestore();
           const docRef = await addDoc(collection(db, "Users"), userData);
           this.authService.setAuthStatus(true);
           this.authService.setUserId(user.uid);
           this.authService.setDocId(docRef.id);
           localStorage.setItem('docId', docRef.id);
           this.userRoleService.setUserRole(this.role);
           if (this.role === 'Job Seeker') {
             this.router.navigate([`${ApplicationRoutes.LocationJobSeeker}`]);
           } else {
             const userinfo = { uid: user.uid };
             const docRef2 = await addDoc(collection(db, "postingjob"), userinfo);
             localStorage.setItem('docIdpostingjob', docRef2.id);
             this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
           }
         }
       } catch (error) {
         console.error('Error:', error);

       }
     } else {
       this.showErrorMessage = true;
       this.cdr.detectChanges();
     }
   }




}

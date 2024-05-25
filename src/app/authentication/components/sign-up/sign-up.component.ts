import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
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
import {  doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  standalone: true,
  imports:[MatTabsModule, FormsModule, ReactiveFormsModule, NgClass, RouterModule,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet],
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
    } else {
      this.labelName = 'Full Name';
      this.role = 'Job Seeker';
    }
    this.cdr.detectChanges()
  }

  notauth(){
    this.authService.setAuthStatus(false)
    this.router.navigate([`${ApplicationRoutes.Empty}`]);
  }

  generateCustomDocId() {
    const timestamp = new Date().getTime();
    const randomString = Math.random().toString(36).substring(7);
    return `${timestamp}_${randomString}`;
  }

  async onSubmitted() {
    if (this.fg.valid) {
      try {
        const signInMethods = await fetchSignInMethodsForEmail(this.auth, this.fg.get('email').value);
        console.log("Sign-in methods:", signInMethods);

        if (signInMethods.length === 0) {
          const userCredential = await createUserWithEmailAndPassword(this.auth, this.fg.get('email').value, this.fg.get('password').value);
          const user = userCredential.user;
          console.log("User created:", user);

          const token = await user.getIdToken();
          localStorage.setItem('authToken', token);
          const userId = user.uid;
          localStorage.setItem('userId', userId);
          const db = getFirestore();
          const userData = {
            email: user.email,
            uid: user.uid,
            type: this.role,
            name: this.fg.get('fullName').value,
            password: this.fg.get('password').value,
          };
          const userCustomDocId = this.generateCustomDocId();
          console.log("Custom User Doc ID:", userCustomDocId);
          const userDocRef = doc(db, "Users", userCustomDocId);

          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            console.log("Document with custom ID already exists:", userCustomDocId);
          } else {
            await setDoc(userDocRef, userData);
            console.log("New document created with custom ID:", userCustomDocId);
            const user =userCredential.user;
            this.userRoleService.setUserRole(this.role);
            localStorage.setItem('userRole', this.role);
            const token = await user.getIdToken();
            localStorage.setItem('authToken', token);
            this.authService.setAuthStatus(true);
            this.authService.setUserId(user.uid);
            localStorage.setItem('docId', userCustomDocId);
            this.userRoleService.setUserRole(this.role);
            localStorage.setItem('userType', userData.type);

            if (this.role === 'Job Seeker') {
              this.router.navigate([`${ApplicationRoutes.LocationJobSeeker}`]);
            } else {
              const postingJobCustomDocId = this.generateCustomDocId();
              console.log("Custom Posting Job Doc ID:", postingJobCustomDocId);
              this.authService.setDocIdposting(postingJobCustomDocId);
              const postingJobData = { uid: user.uid };
              const postingJobDocRef = doc(db, "postingjob", postingJobCustomDocId);
              await setDoc(postingJobDocRef, postingJobData);
              console.log("Posting job document created:", postingJobCustomDocId);
              localStorage.setItem('docIdpostingjob', postingJobCustomDocId);
              this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
            }
          }
        } else {
          console.log("Email is already registered.");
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

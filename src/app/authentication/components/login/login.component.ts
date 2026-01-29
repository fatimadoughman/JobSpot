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
import { doc, getDoc, getFirestore, collection, query, where, getDocs, updateDoc, addDoc } from 'firebase/firestore';
import { UserRoleService } from './../../services/user-role.service';
import { AsyncPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import {  NotificationjobService } from '@root/layout/components/header/Notification.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [
    MatTabsModule, FormsModule, ReactiveFormsModule, NgClass, RouterModule,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet, ToastModule,
    MatProgressSpinnerModule, AsyncPipe],
  providers: [MessageService],
})
export class LoginComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  hide = true;
  role: string = 'Job Seeker';
  showErrorMessage = false;
  labelName: string = 'Full Name';
  isSpinning$: Observable<boolean>;

  constructor(
    private router: Router,
    private loginFormGroupService: LoginFormGroupService,
    private cdr: ChangeDetectorRef,
    private userRoleService: UserRoleService,
    private messageService: MessageService,
    private authservice: AuthService,
    private spinnerService: SpinnerService,
    // private notificationjobService: NotificationjobService
  ) {
    super();
  }

  ngOnInit(): void {
    this.authservice.checkAuthOnInit();
    this.fg = this.loginFormGroupService.getFormGroup();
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

  notauth() {
    // this.authservice.checkAuthOnInit();
    this.router.navigate([`${ApplicationRoutes.Empty}`]);
  }

  async getUserDataFromFirestore(docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, 'Users', docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const userData = docSnap.data();
        console.log("User Data:", userData);
        return userData;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data from Firestore:', error);
      return null;
    }
  }

  async onSubmitted() {
    if (this.fg.valid) {
      const db = getFirestore();
      const email = this.fg.value.email;
      const password = this.fg.value.password;
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const auth = getAuth();
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        this.userRoleService.setUserRole(this.role);
        localStorage.setItem('userRole', this.role);
        const token = await user.getIdToken();
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('userId', user.uid);


        const docId = await this.getUserDocIdFromEmail(email);
        if (docId) {
          this.authservice.setDocId(docId);
          const userData = await this.getUserDataFromFirestore(docId);


          if (userData) {
            const type = userData.type;
            const name=userData.name;
            localStorage.setItem('Username',name);
            console.log("User type:", type);
            console.log("Selected role:", this.role);
            this.subscriptions.add(
              this.userRoleService.getUserRole().subscribe(async () => {
                if (type === this.role) {
                  this.authservice.setAuthStatus(true);
                  if (this.role === 'Job Seeker') {
                    const q = query(collection(db, "applyjob"), where("uid", "==", user.uid));
                    const querySnapshot = await getDocs(q);
                    let docExists = false;
                    querySnapshot.forEach((docSnapshot) => {
                      docExists = true;
                      const docRef = doc(db, "applyjob", docSnapshot.id);
                      localStorage.setItem('applyid', docRef.id);

                    });
                    if (!docExists) {
                      const docRef = await addDoc(collection(db, 'applyjob'), {
                        userId: user.uid,
                        applyid: null,
                      });
                      await updateDoc(docRef, { applyid: docRef.id });
                      localStorage.setItem('applyid', docRef.id);

                    }

                    const userId = user.uid;
                    const userDocId = await this.getUserDocIdFromuserid(userId);
                    if (userDocId) {

                      this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
                    }

                  }else{
                    const q = query(collection(db, "postingjob"), where("uid", "==", user.uid));
                    const querySnapshot = await getDocs(q);
                    let docExists = false;
                    querySnapshot.forEach((docSnapshot) => {
                      docExists = true;
                      const docRef = doc(db, "postingjob", docSnapshot.id);
                      localStorage.setItem('postingid', docRef.id); const userId = user.uid;
                    const userDocId =  this.getUserDocIdFromuserid(userId);
                    if (userDocId) {

                      this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
                    }

                    });
                    if (!docExists) {
                      const docRef = await addDoc(collection(db, 'postingjob'), {
                        userId: user.uid,
                        postingid: null,
                      });
                      await updateDoc(docRef, { postingid: docRef.id });
                      localStorage.setItem('postingid', docRef.id);

                    }


                  }
                  this.spinnerService.stopSpinner();
                  this.isSpinning$ = this.spinnerService.getSpinner();
                } else  {
                  this.spinnerService.stopSpinner();
                  this.isSpinning$ = this.spinnerService.getSpinner();
                  this.messageService.add({
                    key: 'bc',
                    severity: 'warn',
                    summary: 'Attention!',
                    detail: `Wrong account type. Try again.`
                  });
                  this.fg.reset();
                  localStorage.clear()
                  localStorage.removeItem('postingid')
                }
              })
            );
          } else {
            throw new Error('User data not found in Firestore');
          }
        } else {
          throw new Error('User document ID not found');
        }
      } catch (error) {
        console.error('Error during login:', error);
        this.messageService.add({
          key: 'bc',
          severity: 'error',
          summary: 'Error!',
          detail: `Password or email incorrect!`
        });
        setTimeout(() => {
          this.spinnerService.stopSpinner();
          this.isSpinning$ = this.spinnerService.getSpinner();
          this.fg.reset();
        }, 3000);
      }
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }


  async getUserDocIdFromEmail(email: string): Promise<string | null> {
    try {
      const db = getFirestore();
      const usersRef = collection(db, 'Users');
      const q = query(usersRef, where('email', '==', email));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const userDoc = querySnapshot.docs[0];
        return userDoc.id;
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user doc ID from Firestore:', error);
      return null;
    }
  }

  async getUserDocIdFromuserid(userid: string): Promise<string | null> {
    try {
      const db = getFirestore();
      const usersRef = collection(db, 'Users');
      const q = query(usersRef, where('uid', '==', userid));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const userDoc = querySnapshot.docs[0];
        return userDoc.id;
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user doc ID from Firestore:', error);
      return null;
    }
  }
}




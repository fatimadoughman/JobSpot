import { SpinnerService } from './../../../shared/services/spinner.service';
import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SignUpFormGroupService } from '@root/authentication/form-groups/sign-up-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { AsyncPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormControlContainerValidatorDirective } from '@root/shared/automatic-form-validation/components/form-control-container-validator.directive';
import { SubmissionValidationTriggerDirective } from '@root/shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { ValidatorFormDirective } from '@root/shared/automatic-form-validation/components/validator-parent-form.directive';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { UserRoleService } from '@root/authentication/services/user-role.service';
import { getAuth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "firebase/auth";
import {    doc, getFirestore, setDoc } from 'firebase/firestore';
import { AuthService } from '@root/authentication/services/auth.service';
import { Observable } from 'rxjs';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
// import { NotificationjobService } from '@root/authentication/services/Notificationjob.service';


@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  standalone: true,
  imports:[MatTabsModule, FormsModule, ReactiveFormsModule, NgClass, RouterModule,
    ValidatorFormDirective, MatIconModule, FormControlContainerValidatorDirective,
    TextInputComponent, SubmissionValidationTriggerDirective, NgTemplateOutlet,
    AsyncPipe, MatProgressSpinnerModule, ToastModule],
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
  isSpinning$: Observable<boolean>;

  constructor(private router: Router,
    private signUpFormGroupService: SignUpFormGroupService,
    private cdr: ChangeDetectorRef,
    private userRoleService: UserRoleService,
    private authService: AuthService,
    private spinnerService: SpinnerService,
    private messageService: MessageService,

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
  generateCustomDocId2() {
    return 'job_' + Date.now();
}

async onSubmitted() {
  if (this.fg.valid) {
    try {
      const signInMethods = await fetchSignInMethodsForEmail(this.auth, this.fg.get('email').value);
      if (signInMethods.length === 0) {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userCredential = await createUserWithEmailAndPassword(this.auth, this.fg.get('email').value, this.fg.get('password').value);
        const user = userCredential.user;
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
          profileUrl: '',
          CVUrl: '',
          CVName: '',
          phone: '',
          
          linkedIn: '',
          resume: {
            objective: 'To leverage my skills and experiences to contribute to a dynamic organization while growing professionally. I aim to apply my expertise in a challenging role with career advancement opportunities, driving success through innovation and teamwork.',
            responsibilities: 'Key responsibilities: Efficiently manage tasks and projects to achieve goals, ensuring high-quality outcomes and adherence to deadlines. Enhance productivity through team coordination and continuous improvement.',
            communication: 'Strong communication skills enabling effective collaboration and clear exchange of ideas with team members and stakeholders. Present complex information understandably and foster open dialogue to support objectives.',
            leadership: `Proven leader fostering positive team environment, driving initiatives aligned with organization's vision. Inspire and mentor for optimal performance, lead by example with commitment to excellence.`,
            month1: 'Month',
            from1: 'XXXX',
            to1: 'XXXX',
            month2: 'Month',
            from2: 'XXXX',
            to2: 'XXXX',
          }
        };
        const userCustomDocId = this.generateCustomDocId();
        localStorage.setItem('docid', userCustomDocId);
        const userDocRef = doc(db, "Users", userCustomDocId);
        await setDoc(userDocRef, userData);
        this.userRoleService.setUserRole(this.role);
        localStorage.setItem('userRole', this.role);
        this.authService.setAuthStatus(true);
        this.authService.setUserId(user.uid);
        localStorage.setItem('userType', userData.type);
        localStorage.setItem('Username', this.fg.get('fullName').value);
        if (this.role === 'Job Seeker') {
          const applyCustomDocId = this.generateCustomDocId();
          const applyDocRef = doc(db, 'applyjob', applyCustomDocId);
          const applyJobData = {
            uid: user.uid,
            userName: this.fg.get('fullName').value,
            createdAt: new Date().toISOString(),
            applyid: applyCustomDocId,
          };
          await setDoc(applyDocRef, applyJobData);
          localStorage.setItem('applyid', applyCustomDocId);
          this.router.navigate([`${ApplicationRoutes.LocationJobSeeker}`]);
        } else if (this.role === 'Company') {
          const postingCustomDocId = this.generateCustomDocId();
            const postingDocRef = doc(db, 'postingjob', postingCustomDocId);
            const postingJobData = {
              uid: user.uid,
              userName: this.fg.get('fullName').value,
              createdAt: new Date().toISOString(),
              postingid: postingCustomDocId,

            };
            await setDoc(postingDocRef, postingJobData);
            localStorage.setItem('postingid', postingCustomDocId);


          this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
        }

        const notificationCustomDocId = this.generateCustomDocId();
        const notifDocRef = doc(db, 'NotificationsJob', notificationCustomDocId);
        const postingJobData = {
          uid: user.uid,
          createdAt: new Date().toISOString(),
          notifiid: notificationCustomDocId,

        };
        await setDoc(notifDocRef, postingJobData);
        localStorage.setItem('NotificationsJob', notificationCustomDocId);

        const notificationCompanyCustomDocId = this.generateCustomDocId();
        const notifDocRwef = doc(db, 'NotificationsComp', notificationCompanyCustomDocId);
        const notiJobData = {
          uid: user.uid,
          createdAt: new Date().toISOString(),
          notifiid: notificationCompanyCustomDocId,

        };
        await setDoc(notifDocRwef, notiJobData);
        localStorage.setItem('NotificationsComp', notificationCompanyCustomDocId);



        const messageCustomDwocId = this.generateCustomDocId();
        const messageDocRwef = doc(db, 'Messages', messageCustomDwocId);
        const messageData = {
          Senderid: user.uid,
          createdAt: new Date().toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        }),
          MessageId: messageCustomDwocId,

        };
        await setDoc(messageDocRwef, messageData);
        localStorage.setItem('Messages', messageCustomDwocId);

        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } else {
        console.log("Email is already registered.");
      }
    } catch (error) {
      this.messageService.add({
        key: 'bc',
        severity: 'error',
        summary: 'Error!',
        detail: `Email is already registered.`
      });
      setTimeout(() => {
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        this.fg.reset();
      }, 3000);
      console.error('Error:', error);
    }
  } else {
    this.showErrorMessage = true;
    this.cdr.detectChanges();
  }
}


}

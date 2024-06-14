import { ChangeDetectorRef, Component,  OnInit } from '@angular/core';
import { FormArray,  FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DescribeFormGroupService } from '../../form-group/describe-form-group.service';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-describe-job',
  templateUrl: './describe-job.component.html',
  styleUrls: ['./describe-job.component.scss'],
  standalone:true,
  imports:[RadioButtonModule,ReactiveFormsModule,TextInputComponent, AsyncPipe, MatProgressSpinnerModule,FormsModule],
})
export class DescribeJobComponent implements OnInit {
fg:FormGroup;
skills: string[] = [''];
buttonDisabled: boolean = false;
i: number=0;
  showErrorMessage: boolean=false;
  userId: string;
  postingdetails: any;
  isSpinning$: Observable<boolean>;

constructor(private describejobformservice:DescribeFormGroupService,
  private router: Router,
  private cdr: ChangeDetectorRef,
  private authservice:AuthService,
  private spinnerService: SpinnerService,

){}

addInput() {
  this.skills.push('');
}

removeSkill(index: number) {
  this.skills.splice(index, 1);


}


radioOptions = [
  { value: 'One location', inputId: 'onelocation', label: 'One location', description: 'Job is performed at a specific address.' },
  { value: 'Multiple locations', inputId: 'multiple', label: 'Multiple locations', description: 'Job may be performed at multiple sites.' },
  { value: 'Remote', inputId: 'remote', label: 'Remote', description: 'Job is performed remotely.' },
  { value: 'On the road', inputId: 'onroad', label: 'On the road', description: 'Job requires regular travel.' }
];

async ngOnInit(): Promise<void> {
  const targetElement = document.getElementById('describe-job')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  this.authservice.authStatusChanged$.subscribe(isAuthenticated => {
if (!isAuthenticated) {
this.router.navigate([ApplicationRoutes.Login]);
}
});
this.fg = this.describejobformservice.getFormGroup();
this.userId = this.authservice.getUserId();
this.authservice.checkAuthOnInit();
const docId = localStorage.getItem('docidnew');
if (docId) {
  this.postingdetails = await this.getUserDataFromFirestore(docId);
}
}

async getUserDataFromFirestore(docId: string) {
  try {
    const db = getFirestore();
    const docRef = doc(db, 'postingjob', docId);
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


async onClickSave() {
if (this.fg.valid) {
try {
  this.spinnerService.startSpinner();
  this.isSpinning$ = this.spinnerService.getSpinner();
  this.authservice.setAuthStatus(true);
  const userData = this.fg.value;
  localStorage.getItem('docidpost')
  await this.describejobformservice.addFormDataToFirestore(userData);
  console.log('User data added to Firestore successfully');
  this.router.navigate([ApplicationRoutes.IncludeDetail]);
  this.spinnerService.stopSpinner();
  this.isSpinning$ = this.spinnerService.getSpinner();
} catch (error) {
  console.error('Error adding document to Firestore:', error);
  this.showErrorMessage = true;
  this.cdr.detectChanges();
}
} else {
this.showErrorMessage = true;
this.cdr.detectChanges();
}
}


removeJobTitle(index: number) {
  this.skills.splice(index, 1);
  this.buttonDisabled = false;

}
addSkill(): void {
  const skillsFormArray = this.fg.get('skills') as FormArray;
  skillsFormArray.push(new FormControl(''));
  this.skills.push('');
  this.updateButtonState();
}

updateButtonState(): void {
  this.buttonDisabled = this.skills.length >= 7;
}

getFormControl(key: string): FormControl {
  return this.fg.controls[key] as FormControl;
}


}






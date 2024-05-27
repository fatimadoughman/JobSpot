import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DescribeFormGroupService } from '../../form-group/describe-form-group.service';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { AuthService } from '@root/authentication/services/auth.service';

@Component({
  selector: 'app-describe-job',
  templateUrl: './describe-job.component.html',
  styleUrls: ['./describe-job.component.scss'],
  standalone:true,
  imports:[RadioButtonModule,ReactiveFormsModule,TextInputComponent],
})
export class DescribeJobComponent implements OnInit {
fg:FormGroup;
skills: string[] = [''];
buttonDisabled: boolean = false;
i: number=0;
  showErrorMessage: boolean=false;
  userId: string;

constructor(private describejobformservice:DescribeFormGroupService,
  private router: Router,
  private cdr: ChangeDetectorRef,
  private authservice:AuthService
){}




radioOptions = [
  { value: 'onelocation', inputId: 'onelocation', label: 'One location', description: 'Job is performed at a specific address.' },
  { value: 'multiple', inputId: 'multiple', label: 'Multiple locations', description: 'Job may be performed at multiple sites.' },
  { value: 'remote', inputId: 'remote', label: 'Remote', description: 'Job is performed remotely.' },
  { value: 'onroad', inputId: 'onroad', label: 'On the road', description: 'Job requires regular travel.' }
];

ngOnInit(): void {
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

}

getFormControl(key: string): FormControl {
return this.fg.controls[key] as FormControl;
}
async onClickSave() {
if (this.fg.valid) {
try {
  this.authservice.setAuthStatus(true);
  const userData = this.fg.value;
  localStorage.getItem('docidpost')
  await this.describejobformservice.addFormDataToFirestore(userData);
  console.log('User data added to Firestore successfully');
  this.router.navigate([ApplicationRoutes.IncludeDetail]);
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


addInput() {
  this.skills.push('');
  if (this.skills.length > 7) {
    this.buttonDisabled = true;
  }

}
removeJobTitle(index: number) {
  this.skills.splice(index, 1);
  this.buttonDisabled = false;

}


}



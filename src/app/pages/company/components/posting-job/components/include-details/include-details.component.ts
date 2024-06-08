import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { IncludeFormGroupService } from '../../form-group/include-form-group.service';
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
  selector: 'app-include-details',
  templateUrl: './include-details.component.html',
  styleUrls: ['./include-details.component.scss'],
  standalone:true,
  imports:[RadioButtonModule,ReactiveFormsModule,TextInputComponent, AsyncPipe, MatProgressSpinnerModule]
})
export class IncludeDetailsComponent implements OnInit {
fg:FormGroup;
res: string[] = [''];
buttonDisabled: boolean = false;
  showErrorMessage: boolean;
  postingdetails: any;
  isSpinning$: Observable<boolean>;

  constructor(private includeformgroupservice:IncludeFormGroupService,
    private router: Router,
  private cdr: ChangeDetectorRef,
  private authservice:AuthService,
  private spinnerService: SpinnerService
  ) { }

  async ngOnInit() {
    const targetElement = document.getElementById('include-details')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    this.fg = this.includeformgroupservice.getFormGroup();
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
  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  radiotimeOptions = [
    { value: 'Full-time', inputId: 'fulltime', label: 'Full-time'},
    { value: 'Part-time', inputId: 'parttime', label: 'Part-time'},
    { value: 'Either fulltime or parttime', inputId: 'Either fulltime or parttime', label: 'Either fulltime or parttime'},
  ]
  addInput() {
    this.res.push('');
    if (this.res.length > 7) {
      this.buttonDisabled = true;
    }

  }
  removeJobTitle(index: number) {
    this.res.splice(index, 1);
    this.buttonDisabled = false;

  }

  async onClickSave() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        this.authservice.setAuthStatus(true);
        const userData = this.fg.value;
        await this.includeformgroupservice.addFormDataToFirestore(userData);
        console.log('User data added to Firestore successfully');
        this.router.navigate([`${ApplicationRoutes.Compensation}`]);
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
}

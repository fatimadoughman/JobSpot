import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { BasicInfoFormGroupService } from '../../form-group/basic-info-form-group.service';
import { DropdownModule } from 'primeng/dropdown';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { AuthService } from '@root/authentication/services/auth.service';
import { DescribeFormGroupService } from '../../form-group/describe-form-group.service';
import { getFirestore, addDoc, collection, getDocs } from 'firebase/firestore';

@Component({
  selector: 'app-basic-info',
  templateUrl: './basic-info.component.html',
  styleUrls: ['./basic-info.component.scss'],
  standalone:true,
  imports:[TextInputComponent ,DropdownModule, ReactiveFormsModule]
})
export class BasicInfoComponent implements OnInit {
showErrorMessage:boolean=false;
fg:FormGroup
  schedule: {name: string}[] = [
    { name: 'Monday to Friday' },
    { name: 'per month  Weekends only'},
    { name: 'No weekends' },
    { name: 'Holidays' },
  ];
  periodexp: {name: string}[] = [
    { name: 'Less than one week' },
    { name: 'One week'},
    { name: 'Two weeks' },
    { name: 'Three weeks' },
    { name: 'More than three weeks' },
  ];
  userId: string;

 constructor( private basicinfoformgroupservice:BasicInfoFormGroupService,
  private router: Router,
  private cdr: ChangeDetectorRef,
  private authservice:AuthService,
  private describe:DescribeFormGroupService
 ){}

  ngOnInit(): void {
        this.authservice.authStatusChanged$.subscribe(isAuthenticated => {
    if (!isAuthenticated) {
      this.router.navigate([ApplicationRoutes.Login]);
    }
      });
    this.fg = this.basicinfoformgroupservice.getFormGroup();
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
        await this.basicinfoformgroupservice.postingJob(userData);
        console.log('User data added to Firestore successfully');
        this.router.navigate([ApplicationRoutes.MinimumPay]);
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

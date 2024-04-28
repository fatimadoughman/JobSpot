import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { RadioButtonModule } from 'primeng/radiobutton';
import { AccountTypeFormGroupService } from '../../form-groups/account-type-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-account-settings',
  templateUrl: './account-settings.component.html',
  styleUrls: ['./account-settings.component.scss'],
  standalone:true,
  imports:[MatDivider,DialogModule,ButtonModule,RadioButtonModule,ReactiveFormsModule,TextInputComponent]
})
export class AccountSettingsComponent extends BaseComponent implements OnInit  {
  fg: FormGroup;
  clickcancel:boolean=false;
  clicksave:boolean=false;
  visible1: boolean = false;
  visible2: boolean = false;
  visible3: boolean = false;
  constructor( private accountformgroupservice:AccountTypeFormGroupService,private _snackBar: MatSnackBar,
    private router:Router,) {
    super();}

  ngOnInit(): void {
    this.fg = this.accountformgroupservice.getFormGroup();
  };



  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }


  showDialog1() {
    this.visible1 = true;
  }
  showDialog2(){
    this.visible2=true;
  }

  showDialog3(){
    this.visible3=true;
  }
  cancel(){
     this.visible1=false;
     this.visible2=false;
     this.visible3=false;
     this.openSnackbar();
    }
    openSnackbar() {
      this._snackBar.open('No changes were made to your account.', 'Close', {
        duration: 3000,
      });}
savebutton(){
  this.visible1=false;
  this.visible2=false;
  this.visible3=false;
  this.openSnackbar1();
}
openSnackbar1() {
  this._snackBar.open('All changes have successfully saved!', 'Close', {
    duration: 3000,
  });}

 signout(){
  this.router.navigate([`${ApplicationRoutes.SignUp}`]);
 }


}

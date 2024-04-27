import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CertificateService } from '../../../jobseeker-edit-profilee/form-Group/form-Groups-qualification/certificate-form-group.service';

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.component.html',
  styleUrls: ['./certificate.component.scss'],
  standalone:true,
  imports:[ReactiveFormsModule,MatDivider,ButtonModule,DialogModule,TextInputComponent]
})
export class CertificateComponent extends  BaseComponent implements OnInit {
  fg:FormGroup;
  visible: boolean = false;
  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private certificateformgroupservice:CertificateService,private _snackBar: MatSnackBar ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.certificateformgroupservice.getFormGroup();

  }

  cancel(){
    this.visible=false;
  }
  openSnackbar1() {
    this._snackBar.open('All changes have successfully saved!  Waiting for another', 'Close', {
      duration: 3000,
    });}
  saveandopenagain(){
    this.openSnackbar1();
     this.visible=true;
   }
save(){
  this.visible=false;
 }
}

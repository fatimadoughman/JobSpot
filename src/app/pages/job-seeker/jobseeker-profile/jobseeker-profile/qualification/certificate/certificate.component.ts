import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { CertificateService } from '../../../jobseeker-edit-profilee/form-Group/form-Groups-qualification/certificate-form-group.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.component.html',
  styleUrls: ['./certificate.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[ReactiveFormsModule,MatDivider,ButtonModule,DialogModule,TextInputComponent, ToastModule]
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
    constructor(private certificateformgroupservice:CertificateService,
      private messageService: MessageService) {
        super();  }

    ngOnInit(): void {
      this.fg = this.certificateformgroupservice.getFormGroup();

  }

  cancel(){
    this.visible=false;
  }

  saveandopenagain(){
    this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
     this.visible=true;
   }
save(){
  this.visible=false;
 }
}

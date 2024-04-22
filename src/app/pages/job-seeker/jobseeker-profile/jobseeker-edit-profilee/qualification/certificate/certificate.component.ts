import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CertificateService } from '../../form-Group/form-Groups-qualification/certificate-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';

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
                private certificateformgroupservice:CertificateService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.certificateformgroupservice.getFormGroup();

  }
}

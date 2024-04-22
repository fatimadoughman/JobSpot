import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { EducationFormGroupService } from '../../form-Group/form-Groups-qualification/education-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  standalone:true,
  imports:[DialogModule,MatDividerModule,ButtonModule,TextInputComponent,ReactiveFormsModule]
})
export class EducationComponent  extends  BaseComponent implements OnInit{
  fg:FormGroup;

  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private educationformgroupservice:EducationFormGroupService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.educationformgroupservice.getFormGroup();

  }

}

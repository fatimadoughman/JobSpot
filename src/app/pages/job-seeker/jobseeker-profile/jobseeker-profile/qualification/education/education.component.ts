import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';import { EducationFormGroupService } from '../../../jobseeker-edit-profilee/form-Group/form-Groups-qualification/education-form-group.service';
@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[DialogModule,MatDividerModule,ButtonModule,TextInputComponent,ReactiveFormsModule, ToastModule]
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
                private educationformgroupservice:EducationFormGroupService,private messageService: MessageService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.educationformgroupservice.getFormGroup();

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

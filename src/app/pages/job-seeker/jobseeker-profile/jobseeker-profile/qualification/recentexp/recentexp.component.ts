import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { RecentFormGroupService } from '../../../jobseeker-edit-profilee/form-Group/form-Groups-qualification/recent-form-group.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-recentexp',
  templateUrl: './recentexp.component.html',
  styleUrls: ['./recentexp.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,DialogModule,ButtonModule,ReactiveFormsModule,MatDivider,TextInputComponent, ToastModule]
})
export class RecentexpComponent extends  BaseComponent implements OnInit {
  fg:FormGroup;
  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private recentformgroupservice:RecentFormGroupService ,private messageService: MessageService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.recentformgroupservice.getFormGroup();

  }
  cancel(){
    this.visible=false;
  }
 delete(){
  this.visible=false;
  this.messageService.add({ key: 'bc', severity: 'error', summary: 'Error', detail: 'Attention! Your recent work experience has been deleted.' });
 }
  save(){
     this.visible=false;
   }

}



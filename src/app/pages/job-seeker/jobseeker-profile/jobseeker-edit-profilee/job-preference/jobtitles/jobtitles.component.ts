import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { JobtitlesService } from '../../form-Group/form-group-job/jobtitles-form-group.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-jobtitles',
  templateUrl: './jobtitles.component.html',
  styleUrls: ['./jobtitles.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[DialogModule,MatDividerModule,ButtonModule,TextInputComponent,ReactiveFormsModule, ToastModule]
})
export class jobtitlesComponent  extends  BaseComponent implements OnInit{

  fg:FormGroup;
  jobTitles: string[] = [''];
  visible: boolean = false;
  buttonDisabled: boolean = false;
  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private jobtitlesformgroupservice:JobtitlesService,private messageService: MessageService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.jobtitlesformgroupservice.getFormGroup();

  }

  addInput() {
    this.jobTitles.push('');
    if (this.jobTitles.length >= 9) {
      this.buttonDisabled = true;
  }
  }

    removeJobTitle(index: number) {
      this.jobTitles.splice(index, 1);
      this.buttonDisabled = false;
    }
    cancel(){
      this.visible=false;
    }
    save(){  this.visible=false; }
   delete(){
    this.visible=false;
    this.messageService.add({ key: 'bc', severity: 'error', summary: 'Error', detail: 'Attention! Your job title has been deleted.' });

   }
  }

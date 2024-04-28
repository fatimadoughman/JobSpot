import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MinumimpaymentService } from '../../form-Group/form-group-job/minimumpayment-form-group.service';
import { RadioButtonModule } from 'primeng/radiobutton';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-minpay',
  templateUrl: './minpay.component.html',
  styleUrls: ['./minpay.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[DialogModule,MatDividerModule,ButtonModule,TextInputComponent,ReactiveFormsModule,RadioButtonModule, ToastModule],
})
export class MinpayComponent extends  BaseComponent implements OnInit {

  fg:FormGroup;
  jobTitles: string[] = [''];
  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private minpayformgroupservice:MinumimpaymentService,private messageService: MessageService) {
        super();  }

    ngOnInit(): void {
      this.fg = this.minpayformgroupservice.getFormGroup();

  }
  paymentUnit: {name: string}[] = [
    { name: 'per year' },
    { name: 'per month'},
    { name: 'per week' },
    { name: 'per day' },
    { name: 'per hour' }
  ];
  cancel(){
    this.visible=false;
  }
  save(){
     this.visible=false; }
 delete(){
  this.visible=false;
  this.messageService.add({ key: 'bc', severity: 'error', summary: 'Error', detail: 'Attention! Your payment information has been deleted.' });

 }
}

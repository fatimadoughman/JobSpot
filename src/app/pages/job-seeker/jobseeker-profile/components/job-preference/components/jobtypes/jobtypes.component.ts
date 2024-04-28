import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MatDivider } from '@angular/material/divider';
import { CheckboxModule } from 'primeng/checkbox';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { JobtypesService } from '../../form-groups/jobtypes-form-group.service';

@Component({
    selector: 'app-jobtypes',
    templateUrl: './jobtypes.component.html',
    styleUrls: ['./jobtypes.component.scss'],
    standalone: true,
    providers: [MessageService],
    imports: [ButtonModule, DialogModule, TextInputComponent,MatDivider,ReactiveFormsModule,CheckboxModule, ToastModule]
})
export class jobtypesComponent extends  BaseComponent implements OnInit {

  fg:FormGroup;

  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private jobtypesservice:JobtypesService,private messageService: MessageService) {
        super();  }

    ngOnInit(): void {
      this.fg = this.jobtypesservice.getFormGroup();
  }
  jobtypeoption: {label: string, value: string}[] = [
    { label: 'Full -time', value: 'Full -time' },
    { label: 'Part-time', value: 'Part-time' },
    { label: 'Internship', value: 'Internship' },
    { label: 'Contract', value: 'Contract' }
  ];
  cancel(){
    this.visible=false;
  }
  save(){  this.visible=false; }
 delete(){
  this.visible=false;
  this.messageService.add({ key: 'bc', severity: 'error', summary: 'Error', detail: 'Attention! Your job type has been deleted.' });

 }

}


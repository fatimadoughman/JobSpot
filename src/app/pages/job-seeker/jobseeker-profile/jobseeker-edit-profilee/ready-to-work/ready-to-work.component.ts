import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ReadyToWorkFormGroupService } from '../form-Group/form-group-ready-to-work/ready-to-work-form-group.service';
import { CalendarModule } from 'primeng/calendar';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-ready-to-work',
  templateUrl: './ready-to-work.component.html',
  styleUrls: ['./ready-to-work.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,SelectButtonModule,ReactiveFormsModule,CalendarModule, ToastModule]
})
export class ReadyToWorkComponent extends BaseComponent implements OnInit  {
  fg: FormGroup;
  showErrorMessage = false;
  visibile:boolean=false;
  minDate: Date = new Date();
  stateOptions: any[] = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' }
  ];

  constructor(private router:Router,
    private readytowork:ReadyToWorkFormGroupService,
    private messageService: MessageService
  ) {
    super();
  }


  returntoprofile(){
    this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
  }

  ngOnInit(): void {
    this.fg = this.readytowork.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }
cancel(){
  this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
}
save(){
  this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
  setTimeout(() => {
     this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
  }, 3000);
}

onShowCalendar() {
  const targetElement = document.getElementById('down')
    if (targetElement) {
      targetElement.scrollIntoView({ block: "start" });
    }
}
}

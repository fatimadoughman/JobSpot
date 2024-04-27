import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ScheduleService } from '../../form-Group/form-group-job/schedule-form-group.service';
import { CheckboxModule } from 'primeng/checkbox';


@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.scss'],
  standalone:true,
  imports:[ReactiveFormsModule,MatDivider,ButtonModule,DialogModule,CheckboxModule]
})
export class scheduleComponent extends  BaseComponent implements OnInit {

  fg:FormGroup;

  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private scheduleformgroupservice:ScheduleService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.scheduleformgroupservice.getFormGroup();
  }

  dayOption: { label: string, value: string }[] = [
    { label: 'Monday to Friday', value: 'Monday to Friday' },
    { label: 'Weekends as needed', value: 'Weekends as needed' },
    { label: 'Weekends only', value: 'Weekends only' },
    { label: 'No weekends', value: 'No weekends' },
    { label: 'Holidays', value: 'Holidays' }
  ];

  shiftOption: { label: string, value: string }[] = [
    { label: '4 hour shift', value: '4 hour shift' },
    { label: '8 hour shift', value: '8 hour shift' },
    { label: '10 hour shift', value: '10 hour shift' },
    { label: '12 hour shift', value: '12 hour shift' },
    { label: 'Day shift', value: 'Day shift' },
    { label: 'Night shift', value: 'Night shift' },
    { label: 'Evening shift', value: 'Evening shift' },
    { label: 'No nights', value: 'No nights' },
    { label: 'Overnight shift', value: 'Overnight shift' },
    { label: 'After school', value: 'After school' }
  ];

  scheduleOption: { label: string, value: string }[] = [
    { label: 'On call', value: 'On call' },
    { label: 'Choose your own hours', value: 'Choose your own hours' },
    { label: 'Overtime', value: 'Overtime' }
  ];

  cancel(){
    this.visible=false;
  }
  save(){  this.visible=false; }

}

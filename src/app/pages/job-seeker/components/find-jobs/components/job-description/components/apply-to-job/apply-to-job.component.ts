import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApllyToJobFormGroupService } from '../../../../form-groups/apply-to-job-form-group.service';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-apply-to-job',
  templateUrl: './apply-to-job.component.html',
  standalone:true,
  styleUrls: ['./apply-to-job.component.css'],
  imports:[MatDividerModule,TextInputComponent,ReactiveFormsModule]
})
export class ApplyToJobComponent extends  BaseComponent implements OnInit  {
  fg:FormGroup;
  constructor(
              private applytojobgroupservice:ApllyToJobFormGroupService ) {
      super();  }

  ngOnInit(): void {
    this.fg = this.applytojobgroupservice.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;

  }
}

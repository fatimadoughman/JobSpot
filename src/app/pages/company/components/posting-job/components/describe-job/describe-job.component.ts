import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DescribeFormGroupService } from '../../form-group/describe-form-group.service';

@Component({
  selector: 'app-describe-job',
  templateUrl: './describe-job.component.html',
  styleUrls: ['./describe-job.component.scss'],
  standalone:true,
  imports:[RadioButtonModule,ReactiveFormsModule],
})
export class DescribeJobComponent implements OnInit {
fg:FormGroup
constructor(private describejobformservice:DescribeFormGroupService){}
ngOnInit(): void {
  const targetElement = document.getElementById('describe-job')
    if (targetElement) {
      targetElement.scrollIntoView({ block: "end" });
    }
  this.fg = this.describejobformservice.getFormGroup();
}

getFormControl(key: string): FormControl {
  return this.fg.controls[key] as FormControl;
}

onClickSave() {
  console.log(this.fg.value);
}

}

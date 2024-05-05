import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DescribeFormGroupService } from '../../form-group/describe-form-group.service';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-describe-job',
  templateUrl: './describe-job.component.html',
  styleUrls: ['./describe-job.component.scss'],
  standalone:true,
  imports:[RadioButtonModule,ReactiveFormsModule,TextInputComponent],
})
export class DescribeJobComponent implements OnInit {
fg:FormGroup;
skills: string[] = [''];
buttonDisabled: boolean = false;
i: number=0;
constructor(private describejobformservice:DescribeFormGroupService,
  private router: Router,
  private cdr: ChangeDetectorRef,
){}

ngOnInit(): void {
  const targetElement = document.getElementById('describe-job')
    if (targetElement) {
      targetElement.scrollIntoView({ block: "end" });
    }
  this.fg = this.describejobformservice.getFormGroup();
}


radioOptions = [
  { value: 'onelocation', inputId: 'onelocation', label: 'One location', description: 'Job is performed at a specific address.' },
  { value: 'multiple', inputId: 'multiple', label: 'Multiple locations', description: 'Job may be performed at multiple sites.' },
  { value: 'remote', inputId: 'remote', label: 'Remote', description: 'Job is performed remotely.' },
  { value: 'onroad', inputId: 'onroad', label: 'On the road', description: 'Job requires regular travel.' }
];

getFormControl(key: string): FormControl {
  return this.fg.controls[key] as FormControl;
}

onClickSave() {
  if (this.fg.valid) {
    this.router.navigate([`${ApplicationRoutes.IncludeDetail}`]);
  } else {
    this.cdr.detectChanges();
  }
}


addInput() {
  this.skills.push('');
  if (this.skills.length > 7) {
    this.buttonDisabled = true;
  }

}
removeJobTitle(index: number) {
  this.skills.splice(index, 1);
  this.buttonDisabled = false;

}


}



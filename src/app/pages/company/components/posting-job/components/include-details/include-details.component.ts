import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { IncludeFormGroupService } from '../../form-group/include-form-group.service';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';

@Component({
  selector: 'app-include-details',
  templateUrl: './include-details.component.html',
  styleUrls: ['./include-details.component.scss'],
  standalone:true,
  imports:[RadioButtonModule,ReactiveFormsModule,TextInputComponent]
})
export class IncludeDetailsComponent implements OnInit {
fg:FormGroup;
res: string[] = [''];
buttonDisabled: boolean = false;
  constructor(private includeformgroupservice:IncludeFormGroupService) { }
  ngOnInit() {
    this.fg = this.includeformgroupservice.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  radiotimeOptions = [
    { value: 'fulltime', inputId: 'fulltime', label: 'Full-time'},
    { value: 'parttime', inputId: 'parttime', label: 'Part-time'},
    { value: 'Either fulltime or parttime', inputId: 'Either fulltime or parttime', label: 'Either fulltime or parttime'},
  ]
  addInput() {
    this.res.push('');
    if (this.res.length > 7) {
      this.buttonDisabled = true;
    }

  }
  removeJobTitle(index: number) {
    this.res.splice(index, 1);
    this.buttonDisabled = false;

  }

onClickSave() {

}
}

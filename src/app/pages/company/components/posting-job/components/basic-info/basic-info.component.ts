import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { BasicInfoFormGroupService } from '../../form-group/basic-info-form-group.service';
import { DropdownModule } from 'primeng/dropdown';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-basic-info',
  templateUrl: './basic-info.component.html',
  styleUrls: ['./basic-info.component.scss'],
  standalone:true,
  imports:[TextInputComponent ,DropdownModule, ReactiveFormsModule]
})
export class BasicInfoComponent implements OnInit {
fg:FormGroup
  schedule: {name: string}[] = [
    { name: 'Monday to Friday' },
    { name: 'per month  Weekends only'},
    { name: 'No weekends' },
    { name: 'Holidays' },
  ];
  periodexp: {name: string}[] = [
    { name: 'Less than one week' },
    { name: 'One week'},
    { name: 'Two weeks' },
    { name: 'Three weeks' },
    { name: 'More than three weeks' },
  ];

 constructor( private basicinfoformgroupservice:BasicInfoFormGroupService,
  private router: Router,
  private cdr: ChangeDetectorRef,
 ){}
  ngOnInit(): void {
    this.fg = this.basicinfoformgroupservice.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickSave() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.DescribeJob}`]);
    } else {
      this.cdr.detectChanges();
    }
  }

}

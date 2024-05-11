import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CompensationFormGroupService } from '../../form-group/compensation-form-group.service';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addcompensation',
  templateUrl: './addcompensation.component.html',
  styleUrls: ['./addcompensation.component.scss'],
  standalone:true,
  imports:[ReactiveFormsModule,DropdownModule,TextInputComponent],
})
export class AddcompensationComponent implements OnInit {
fg:FormGroup;
showMinMaxInputs: boolean = false;
isPayTypeSingle: boolean = true;

  constructor( private copmenstaionformgroup:CompensationFormGroupService,
    private router:Router,
    private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.fg = this.copmenstaionformgroup.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

 typeofpay=[
      { name: 'Single Amount', value: 'single' },
      { name: 'Range (Min-Max)', value: 'range' }]
  rate = [
        { name: 'per-hour', value: 'hourly' },
        { name: 'per-day', value: 'daily' },
        { name: 'per-week', value: 'weekly' },
        { name: 'per-month', value: 'monthly' },
        { name: 'per-year', value: 'yearly' },
      ];


showreview(){
  this.router.navigate([`${ApplicationRoutes.ReviewJob}`]);
}

onClickFinish() {
  this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
}

onPayTypeChange(event: any) {
  this.isPayTypeSingle = event.value.value === 'single';
  this.cdr.detectChanges();
}

}

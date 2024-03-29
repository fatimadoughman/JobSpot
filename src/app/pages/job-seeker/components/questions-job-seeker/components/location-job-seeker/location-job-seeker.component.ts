import { LocationJobSeekerFormGroupService } from './../../form-groups/location-job-seeker-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MatDividerModule } from '@angular/material/divider';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';

@Component({
  selector: 'app-location-job-seeker',
  standalone: true,
  imports: [TextInputComponent, ReactiveFormsModule, SelectButtonModule, MatDividerModule],
  templateUrl: './location-job-seeker.component.html',
  styleUrl: './location-job-seeker.component.scss'
})
export class LocationJobSeekerComponent extends BaseComponent implements OnInit {

  fg: FormGroup;
  hide = true;
  showErrorMessage = false;
  stateOptions: any[] = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' }
  ];

  constructor(private router: Router,
    private locationJobSeekerFormGroupService: LocationJobSeekerFormGroupService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.locationJobSeekerFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickContinue() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.MinimumPay}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickSkip(){
    this.router.navigate([`${ApplicationRoutes.MinimumPay}`]);
  }

}

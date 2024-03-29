import { MinimumPayFormGroupService } from './../../form-groups/minimum-pay-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';
import { DropdownModule } from 'primeng/dropdown';

@Component({
  selector: 'app-minimum-pay',
  standalone: true,
  imports: [TextInputComponent, ReactiveFormsModule, MatDividerModule, DropdownModule],
  templateUrl: './minimum-pay.component.html',
  styleUrl: './minimum-pay.component.scss'
})
export class MinimumPayComponent extends BaseComponent implements OnInit {

  fg: FormGroup;
  hide = true;
  showErrorMessage = false;
  paymentUnit: {name: string}[] = [
    { name: 'per year' },
    { name: 'per month'},
    { name: 'per week' },
    { name: 'per day' },
    { name: 'per hour' }
  ];

  constructor(private router: Router,
    private minimumPayFormGroupService: MinimumPayFormGroupService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.minimumPayFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickContinue() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.DesiredJob}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickSkip(){
    this.router.navigate([`${ApplicationRoutes.DesiredJob}`]);
  }

}

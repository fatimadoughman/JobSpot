import { DesiredJobFormGroupService } from './../../form-groups/desired-job-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';

@Component({
  selector: 'app-desired-job',
  standalone: true,
  imports: [TextInputComponent, MatDividerModule],
  templateUrl: './desired-job.component.html',
  styleUrl: './desired-job.component.scss'
})
export class DesiredJobComponent extends BaseComponent implements OnInit {

  fg: FormGroup;
  hide = true;
  showErrorMessage = false;

  constructor(private router: Router,
    private desiredJobFormGroupService: DesiredJobFormGroupService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.desiredJobFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onClickViewJobs() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickSkip(){
    this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
  }

}

import { OnlinePresenceFormGroupService } from './../../form-groups/online-presence-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'app-online-presence',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, CheckboxModule],
  templateUrl: './online-presence.component.html',
  styleUrl: './online-presence.component.scss'
})
export class OnlinePresenceComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  isOthers: boolean;
  showErrorMessage = false;

  constructor(private router: Router,
    private onlinePresenceFormGroupService: OnlinePresenceFormGroupService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.onlinePresenceFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  handleCheckboxChange(event: any) {
    this.isOthers = event.checked.length;
  }

  onClickNext() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.PayAndBenefits}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickBack(){
    this.router.navigate([`${ApplicationRoutes.AdditionalInfo}`]);
  }
}
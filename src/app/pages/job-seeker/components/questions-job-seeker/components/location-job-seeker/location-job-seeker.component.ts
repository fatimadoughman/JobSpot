import { LocationJobSeekerFormGroupService } from './../../form-groups/location-job-seeker-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MatDividerModule } from '@angular/material/divider';
import { SelectButtonModule } from 'primeng/selectbutton';
import { AuthService } from '@root/authentication/services/auth.service';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-location-job-seeker',
  standalone: true,
  imports: [TextInputComponent, ReactiveFormsModule, SelectButtonModule, MatDividerModule,
    MatProgressBarModule, AsyncPipe],
  templateUrl: './location-job-seeker.component.html',
  styleUrl: './location-job-seeker.component.scss',
})
export class LocationJobSeekerComponent extends BaseComponent implements OnInit {
  isSpinning$: Observable<boolean>;
  fg: FormGroup;
  hide = true;
  showErrorMessage = false;
  stateOptions: any[] = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' }
  ];
   userId : string;

  constructor(private router: Router,
    private locationJobSeekerFormGroupService: LocationJobSeekerFormGroupService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService
     ) {
      super();
    }

  ngOnInit(): void { this.authservice.checkAuthOnInit();
    this.fg = this.locationJobSeekerFormGroupService.getFormGroup();
    this.userId = this.authservice.getUserId();

  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  async onClickContinue() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.locationJobSeekerFormGroupService.addFormDataToFirestore(userData);
        this.router.navigate([ApplicationRoutes.MinimumPay]);
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.showErrorMessage = true;
        this.cdr.detectChanges();
      }
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickSkip(){
    this.router.navigate([`${ApplicationRoutes.MinimumPay}`]);
  }

}

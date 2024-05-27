import { MinimumPayFormGroupService } from './../../form-groups/minimum-pay-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { DropdownModule } from 'primeng/dropdown';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-minimum-pay',
  standalone: true,
  imports: [TextInputComponent, ReactiveFormsModule, MatDividerModule, DropdownModule,
    MatProgressBarModule, AsyncPipe],
  templateUrl: './minimum-pay.component.html',
  styleUrl: './minimum-pay.component.scss'
})
export class MinimumPayComponent extends BaseComponent implements OnInit {
  isSpinning$: Observable<boolean>;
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
  userId : string;

  constructor(private router: Router,
    private minimumPayFormGroupService: MinimumPayFormGroupService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.minimumPayFormGroupService.getFormGroup();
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
        await this.minimumPayFormGroupService.addFormDataToFirestore(userData);
        this.router.navigate([ApplicationRoutes.DesiredJob]);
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
    this.router.navigate([`${ApplicationRoutes.DesiredJob}`]);
  }

}

import { DesiredJobFormGroupService } from './../../form-groups/desired-job-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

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
    private cdr: ChangeDetectorRef,) {
      super();
    }

  ngOnInit(): void {
    this.fg = this.desiredJobFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  async onClickViewJobs() {
    if (this.fg.valid) {
      try {
        const userData = this.fg.value;
        await this.desiredJobFormGroupService.addFormDataToFirestore(userData);
        this.router.navigate([ApplicationRoutes.FindJobs]);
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
    this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
  }

}

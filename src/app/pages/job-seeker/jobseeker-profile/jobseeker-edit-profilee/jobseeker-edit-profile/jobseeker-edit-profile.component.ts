import { Component, OnInit,} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { MatDividerModule } from '@angular/material/divider';
import { JobseekerEditProfileFormGroupService } from '../form-Group/form-Groups-qualification/jobseeker-edit-profile-form-group.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-jobseeker-edit-profile',
  templateUrl: './jobseeker-edit-profile.component.html',
  styleUrls: ['./jobseeker-edit-profile.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,TextInputComponent,ReactiveFormsModule,MatDividerModule, ToastModule],
})
export class jobseekerEditProfileComponent extends BaseComponent implements OnInit {
   fg:FormGroup;
  ngOnInit(): void {
    this.fg = this.jobseekereeditprofileservice.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;

  }

  constructor(private router:Router, private jobseekereeditprofileservice:JobseekerEditProfileFormGroupService,
    private messageService: MessageService
   ) {
    super();  }


returntoprofile(){
  this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
}

onSave() {
  this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
   setTimeout(() => {
    this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
  }, 3000);
}

}



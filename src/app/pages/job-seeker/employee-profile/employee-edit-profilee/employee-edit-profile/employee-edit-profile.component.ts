import { Component, OnInit,} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';

import { MatDividerModule } from '@angular/material/divider';
import { EmployeeEditProfileFormGroupService } from '../form-Groups/employee-edit-profile-form-group.service';

@Component({
  selector: 'app-employee-edit-profile',
  templateUrl: './employee-edit-profile.component.html',
  styleUrls: ['./employee-edit-profile.component.scss'],
  standalone:true,
  imports:[MatIcon,TextInputComponent,ReactiveFormsModule,MatDividerModule],
})
export class EmployeeEditProfileComponent extends BaseComponent implements OnInit {
   fg:FormGroup;
  ngOnInit(): void {
    this.fg = this.employeeeeditprofileservice.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;

  }

  constructor(private router:Router, private employeeeeditprofileservice:EmployeeEditProfileFormGroupService ) {
    super();  }


returntoprofile(){
  this.router.navigate([`${ApplicationRoutes.EmployeeProfile}`]);
}

}



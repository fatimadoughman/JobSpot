import { Component, OnInit,} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { MatDividerModule } from '@angular/material/divider';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { EmployerEditProfileFormGroupService } from '../../form-groups/employer-edit-profile-form-group.service';

@Component({
  selector: 'app-employer-edit-profile',
  templateUrl: './employer-edit-profile.component.html',
  styleUrls: ['./employer-edit-profile.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatIcon,TextInputComponent,ReactiveFormsModule,MatDividerModule, ToastModule],
})
export class EmployerEditProfileComponent extends BaseComponent implements OnInit {
   fg:FormGroup;
   
   constructor(private router:Router,
    private employerEditProfileFormGroupService:EmployerEditProfileFormGroupService,
    private messageService: MessageService
  ) { super(); }
    
    ngOnInit(): void {
      this.fg = this.employerEditProfileFormGroupService.getFormGroup();
    }
  
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;
  
    }

returntoprofile(){
  this.router.navigate([`${ApplicationRoutes.EmployerProfile}`]);
}

onSave() {
  this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
   setTimeout(() => {
    this.router.navigate([`${ApplicationRoutes.EmployerProfile}`]);
  }, 3000);
}

}



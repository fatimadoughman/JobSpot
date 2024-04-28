import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TextInputComponent } from "../../../../../../shared/components/text-input/text-input.component";
import { MatDivider } from '@angular/material/divider';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { SkillsFormGroupService } from '../../../jobseeker-edit-profilee/form-Group/form-Groups-qualification/skills-form-group.service';

@Component({
    selector: 'app-skills',
    templateUrl: './skills.component.html',
    styleUrls: ['./skills.component.scss'],
    standalone: true,
    providers: [MessageService],
    imports: [ButtonModule, DialogModule, TextInputComponent,MatDivider,ReactiveFormsModule, ToastModule]
})
export class SkillsComponent extends  BaseComponent implements OnInit {

  fg:FormGroup;

  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private skills:SkillsFormGroupService,private messageService: MessageService) {
        super();  }

    ngOnInit(): void {
      this.fg = this.skills.getFormGroup();

  }
  cancel(){
    this.visible=false;
  }
  saveandopenagain(){
    this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
     this.visible=true;
   }
save(){
  this.visible=false;
 }

}


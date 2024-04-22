import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { LanguageFromGroupService } from '../../form-Group/form-Groups-qualification/language-form-group.service';
@Component({
  selector: 'app-language',
  templateUrl: './language.component.html',
  styleUrls: ['./language.component.scss'],
  standalone:true,
  imports:[DialogModule,MatDividerModule,ButtonModule,TextInputComponent,ReactiveFormsModule]
})
export class LanguageComponent extends  BaseComponent implements OnInit {

  fg:FormGroup;

  visible: boolean = false;

  showDialog() {
      this.visible = true;
    }
    getFormControl(key: string): FormControl {
      return this.fg.controls[key] as FormControl;

    }
    constructor(
                private languageformgroupservice:LanguageFromGroupService ) {
        super();  }

    ngOnInit(): void {
      this.fg = this.languageformgroupservice.getFormGroup();

  }
}

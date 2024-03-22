import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormControlValidatorDirective } from '../../automatic-form-validation/components/form-control-validator.directive';
import { MatInputModule } from '@angular/material/input';
import { FormFieldWrapperDirective } from '../../automatic-form-validation/components/form-control-wrapper.directive';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgClass } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BaseComponent } from '@root/shared/components/base-component/base-component';

@Component({
  selector: 'app-text-input',
  templateUrl: './text-input.component.html',
  styleUrls: ['./text-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatFormFieldModule, NgClass, MatTooltipModule, FormFieldWrapperDirective, MatInputModule,
    FormsModule, FormControlValidatorDirective, ReactiveFormsModule]
})
export class TextInputComponent extends BaseComponent {
  @Output() triggerBlur = new EventEmitter<void>();
  @Input({ required: true }) title: string;
  @Input({ required: true }) control: FormControl;
  @Input() icon: string;
  @Input() showTitleAbove = true;
  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() isReadonly = false;

  constructor() { super(); }


  onBlur() {
    this.triggerBlur.emit();
  }
}

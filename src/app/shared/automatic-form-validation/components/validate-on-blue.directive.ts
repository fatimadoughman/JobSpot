import { Directive, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: '[validate-onblur]',
  standalone: true,
})
export class ValidateOnBlurDirective {
  constructor(public formControl: NgControl) {
  }

  @HostListener('blur') onBlur() {
    this.formControl.control.markAsTouched();
  }
}

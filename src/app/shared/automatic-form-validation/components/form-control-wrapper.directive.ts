import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: 'mat-form-field',
    standalone: true
})

export class FormFieldWrapperDirective {
    constructor(private vcr: ViewContainerRef) { }

    getVcr() {
        return this.vcr;
    }
}

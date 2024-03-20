import { Component, ChangeDetectionStrategy, Input, ChangeDetectorRef } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
    selector: 'app-validation-message',
    template: '<mat-error class="text-xs leading-none z-50 mb-2 absolute left-0 -bottom-[22px]" [class.hidden]="hide">{{textMessage}}</mat-error>',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [MatFormFieldModule],
})
export class ValidationMessageComponent {
    textMessage = '';
    hide = true;

    @Input()
    set text(value: string) {
        if (this.textMessage !== value) {
            this.textMessage = value;
            this.hide = false;
            this.cdr.detectChanges();
        }
    }

    constructor(private cdr: ChangeDetectorRef) { }
}

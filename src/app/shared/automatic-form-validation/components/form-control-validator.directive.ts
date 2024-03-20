import { SubmissionValidationEventService } from './../services/validator-submission-event.service';
import { Directive, OnInit, OnDestroy, Optional, Host, ComponentRef, ViewContainerRef, Input, Renderer2, ElementRef } from '@angular/core';
import { NgControl } from '@angular/forms';
import { ValidationErrorMappingService } from '@shared/automatic-form-validation/services/validation-message-generator.service';
import { Subject, merge, EMPTY } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ValidationMessageComponent } from '@shared/automatic-form-validation/components/validation-error-message.component';
import { ValidatorFormDirective } from '@shared/automatic-form-validation/components/validator-parent-form.directive';
import { FormFieldWrapperDirective } from '@shared/automatic-form-validation/components/form-control-wrapper.directive';
import { ErrorMessageContainerDirective } from '@shared/automatic-form-validation/components/error-message-container.directive';
import { ErrorDynamicGeneratorService } from '@shared/automatic-form-validation/services/dynamic-error-message-generator.service';


@Directive({
    selector: '[formControlName], [formControl], [appFormControl]',
    providers: [ValidationErrorMappingService, ErrorDynamicGeneratorService],
    standalone: true,
})

export class FormControlValidatorDirective implements OnInit, OnDestroy {
    @Input() errorContainer: ErrorMessageContainerDirective;
    destroy$ = new Subject<void>();
    ref: ComponentRef<ValidationMessageComponent> = null;
    vcr: ViewContainerRef;
    constructor(private control: NgControl,
        public renderer: Renderer2,
        public elementRef: ElementRef,
        @Optional() @Host() private form: ValidatorFormDirective,
        private viewContainerRef: ViewContainerRef,
        private submissionValidationTrigger: SubmissionValidationEventService,
        @Optional() @Host() private fieldWrapperVcr: FormFieldWrapperDirective,
        @Optional() @Host() private errorMessageContainerDirective: ErrorMessageContainerDirective,
        private errorDynamicGeneratorService: ErrorDynamicGeneratorService
    ) {
        if (errorMessageContainerDirective) {
            this.vcr = this.errorMessageContainerDirective.getVcr();
        }
        else if (fieldWrapperVcr) {
            this.vcr = this.fieldWrapperVcr.getVcr();
        }
        else {
            this.vcr = this.viewContainerRef;
        }
    }

    ngOnInit() {
        this.renderer.setAttribute(this.elementRef.nativeElement, 'autocomplete', 'new-password');
        if (this.errorContainer) {
            this.vcr = this.errorContainer.getVcr();
        }
        const submit$ = this.form?.submit$ || EMPTY;
        merge(
            submit$,
            this.control.valueChanges,
            this.submissionValidationTrigger.submitted$,
        ).pipe(
            takeUntil(this.destroy$)
        ).subscribe(() => {
            const controlErrors = (this.control.dirty) ? this.control.errors : null;
            this.errorDynamicGeneratorService.onErrorOccurred(controlErrors, this.control, this.vcr);
        });
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.ref?.destroy();
    }
}

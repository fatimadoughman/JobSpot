import { Directive, OnInit, OnDestroy, Optional, Host, ComponentRef, ViewContainerRef, Input } from '@angular/core';
import { ControlContainer } from '@angular/forms';
import { ValidationErrorMappingService } from '@shared/automatic-form-validation/services/validation-message-generator.service';
import { EMPTY, Subject, merge } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ValidationMessageComponent } from '@shared/automatic-form-validation/components/validation-error-message.component';
import { ValidatorFormDirective } from '@shared/automatic-form-validation/components/validator-parent-form.directive';
import { FormFieldWrapperDirective } from '@shared/automatic-form-validation/components/form-control-wrapper.directive';
import { ErrorMessageContainerDirective } from '@shared/automatic-form-validation/components/error-message-container.directive';
import { ErrorDynamicGeneratorService } from '@shared/automatic-form-validation/services/dynamic-error-message-generator.service';
@Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: '[formGroupName], [formGroup], [formArrayName], [formArray]',
    providers: [ValidationErrorMappingService, ErrorDynamicGeneratorService],
    standalone: true,
})

export class FormControlContainerValidatorDirective implements OnInit, OnDestroy {
    @Input() errorContainer: ErrorMessageContainerDirective;
    @Input() showValidation = true;
    destroy$ = new Subject<void>();
    ref: ComponentRef<ValidationMessageComponent> = null;
    vcr: ViewContainerRef;
    constructor(private control: ControlContainer,
        @Optional() @Host() private form: ValidatorFormDirective,
        private viewContainerRef: ViewContainerRef,
        @Optional() @Host() private fieldWrapperVcr: FormFieldWrapperDirective,
        @Optional() @Host() private errorMessageContainerDirective: ErrorMessageContainerDirective,
        private errorDynamicGeneratorService: ErrorDynamicGeneratorService,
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
        if (this.showValidation) {
            if (this.errorContainer) {
                this.vcr = this.errorContainer.getVcr();
            }
            const submit$ = this.form?.submit$ || EMPTY;
            merge(
                submit$,
                this.control.valueChanges,
            ).pipe(
                takeUntil(this.destroy$)
            ).subscribe(() => {
                const controlErrors = this.control.errors;
                this.errorDynamicGeneratorService.onErrorOccurred(controlErrors, this.control, this.vcr);
            });
        }
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.ref?.destroy();
    }
}

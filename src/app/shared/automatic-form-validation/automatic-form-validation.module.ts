import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ValidationMessageComponent } from '@shared/automatic-form-validation/components/validation-error-message.component';
import { ValidatorFormDirective } from '@shared/automatic-form-validation/components/validator-parent-form.directive';
import { FormControlValidatorDirective } from '@shared/automatic-form-validation/components/form-control-validator.directive';
import { FormControlContainerValidatorDirective } from '@shared/automatic-form-validation/components/form-control-container-validator.directive';
import { FormFieldWrapperDirective } from '@shared/automatic-form-validation/components/form-control-wrapper.directive';
import { ErrorMessageContainerDirective } from '@shared/automatic-form-validation/components/error-message-container.directive';
import { SubmissionValidationTriggerDirective } from '@shared/automatic-form-validation/components/submission-validation-trigger.directive';
import { SubmissionValidationEventService } from '@shared/automatic-form-validation/services/validator-submission-event.service';
import { ValidateOnBlurDirective } from '@shared/automatic-form-validation/components/validate-on-blue.directive';
import { MatFormFieldModule } from '@angular/material/form-field';

@NgModule({
    imports: [
        CommonModule,
        MatFormFieldModule,
        ValidationMessageComponent,
        ValidatorFormDirective,
        FormControlValidatorDirective,
        FormControlContainerValidatorDirective,
        FormFieldWrapperDirective,
        ErrorMessageContainerDirective,
        SubmissionValidationTriggerDirective,
        ValidateOnBlurDirective
    ],
    exports: [
        ValidationMessageComponent,
        ValidatorFormDirective,
        FormControlValidatorDirective,
        FormControlContainerValidatorDirective,
        FormFieldWrapperDirective,
        ErrorMessageContainerDirective,
        SubmissionValidationTriggerDirective,
        ValidateOnBlurDirective
    ],
    providers: [SubmissionValidationEventService]
})
export class AutomaticFormValidationModule { }

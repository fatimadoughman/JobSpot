
import { Directive, ElementRef, Renderer2, OnInit, OnDestroy, Host, Optional } from '@angular/core';
import { fromEvent, Subject } from 'rxjs';
import { shareReplay, takeUntil } from 'rxjs/operators';
import { SubmissionValidationEventService } from '@shared/automatic-form-validation/services/validator-submission-event.service';
import { UntypedFormArray, UntypedFormGroup, ControlContainer } from '@angular/forms';

@Directive({
    // eslint-disable-next-line @angular-eslint/directive-selector
    selector: 'form[formGroup], [formGroupName]',
    standalone: true
})

export class ValidatorFormDirective implements OnInit, OnDestroy {
    //Export submit event to trigger the validation
    submit$ = fromEvent(this.form, 'submit').pipe(shareReplay(1));
    //Destroy subscription
    destroy$ = new Subject<void>();
    constructor(private elementRef: ElementRef,
        public renderer: Renderer2,
        private submissionValidationTrigger: SubmissionValidationEventService,
        @Optional() @Host() private controlContainer: ControlContainer) {/* DI */ }

    ngOnInit() {
        this.renderer.setAttribute(this.elementRef.nativeElement, 'autocomplete', 'off');
        //Mark all the fields of this form as touched if this event is triggered
        this.submissionValidationTrigger.submitted$.pipe(
            takeUntil(this.destroy$)
        ).subscribe((data) => {
            if (data === this.elementRef.nativeElement.id) {
                this.markFormGroupTouched(this.controlContainer.control as UntypedFormGroup);
            }
        });
    }

    ngOnDestroy() {
        this.destroy$.next();
    }
    get form() {
        return this.elementRef.nativeElement;
    }

    private markFormGroupTouched(formGroup: UntypedFormGroup | UntypedFormArray) {
        Object.values(formGroup.controls).forEach(control => {
            control.markAsTouched();
            control.markAsDirty();
            control.updateValueAndValidity({ emitEvent: false });

            if ((control as UntypedFormGroup) && (control as UntypedFormGroup).controls) {
                control.markAllAsTouched();
                this.markFormGroupTouched((control as UntypedFormGroup));
            }
            if ((control as UntypedFormArray) && (control as UntypedFormArray).controls) {
                control.markAllAsTouched();
                this.markFormGroupTouched((control as UntypedFormArray));
            }
        });
    }
}

import { Directive, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { fromEvent, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { SubmissionValidationEventService } from '@shared/automatic-form-validation/services/validator-submission-event.service';
@Directive({
    selector: '[appFormValidationTrigger]',
    standalone: true
})

export class SubmissionValidationTriggerDirective implements OnInit, OnDestroy {
    destroy$ = new Subject<void>();

    constructor(private elementRef: ElementRef,
        private submissionValidationEventService: SubmissionValidationEventService) { }

    ngOnInit() {
        fromEvent(this.elementRef.nativeElement, 'click').pipe(
            takeUntil(this.destroy$)
        ).subscribe(() => {
            this.submissionValidationEventService.submitted$.next(this.elementRef.nativeElement.id);
        });
    }
    ngOnDestroy() {
        this.destroy$.next();
    }
}

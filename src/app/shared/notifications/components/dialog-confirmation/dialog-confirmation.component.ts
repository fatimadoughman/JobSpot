import { Component, ChangeDetectionStrategy, Inject, HostListener } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialogData } from '../../models/dialog-confirmation-data.model';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, NgClass } from '@angular/common';

@Component({
    selector: 'app-dialog-confirmation',
    templateUrl: './dialog-confirmation.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        MatDialogModule,
        NgClass,
        MatIconModule,
        MatButtonModule,
        CommonModule
    ],
})
export class ConfirmationDialogComponent {

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: ConfirmationDialogData,
        private mdDialogRef: MatDialogRef<ConfirmationDialogComponent>
    ) { }

    @HostListener('keydown.esc')
    public onEsc() {
        this.close(false);
    }
    public close(value: boolean) {
        this.mdDialogRef.close(value);
    }
    public confirm() {
        this.close(true);
    }

}

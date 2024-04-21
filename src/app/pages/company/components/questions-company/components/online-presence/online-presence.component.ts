import { NgStyle } from '@angular/common';
import { OnlinePresenceFormGroupService } from './../../form-groups/online-presence-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SnackBarNotificationService } from '@root/shared/notifications/services/snackbar-notification.service';
import { CheckboxModule } from 'primeng/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { ImagePreviewComponent } from '@root/shared/components/image-preview/image-preview.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-online-presence',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, CheckboxModule, NgStyle, MatIconModule, ReactiveFormsModule],
  templateUrl: './online-presence.component.html',
  styleUrl: './online-presence.component.scss'
})
export class OnlinePresenceComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  isOthers: boolean;
  showErrorMessage = false;
  uploadedImage: any;
  uploadedLogo: any;
  uploadedFile: any;
  imageLink: string;
  logoLink: string;

  constructor(private router: Router,
    private onlinePresenceFormGroupService: OnlinePresenceFormGroupService,
    private snackBarNotificationService: SnackBarNotificationService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog) {
      super();
    }

  get imageExtensions() {
    return ['.jpeg', '.png', '.svg', '.jpg'].join(', ');
  }

  ngOnInit(): void {
    this.fg = this.onlinePresenceFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  handleCheckboxChange(event: any) {
    this.isOthers = event.checked.length;
  }

  onLogoUploaded(event: any) {
    this.uploadedLogo = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      this.logoLink = e.target.result as string;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(this.uploadedLogo);
    this.onDeleteSelectedFile();
  }

  onImageUploaded(event: any) {
    this.uploadedImage = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imageLink = e.target.result as string;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(this.uploadedImage);
    this.onDeleteSelectedFile();
  }

  displayImage(imageLink: string) {
    this.dialog.open(ImagePreviewComponent, {
      data: imageLink,
      width: '100%',
      height: '100dvh',
      hasBackdrop: true,
      disableClose: true
    });
  }

  onDeleteSelectedLogo() {
    this.logoLink = null;
    this.uploadedLogo = null;
  }

  onDeleteSelectedImage() {
    this.imageLink = null;
    this.uploadedImage = null;
  }

  onDeleteSelectedFile() {
    this.uploadedFile = null;
  }

  onClickNext() {
    if (this.fg.valid) {
      this.router.navigate([`${ApplicationRoutes.PayAndBenefits}`]);
    } else {
      this.snackBarNotificationService.warning("Please fill the needed information.");
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickBack(){
    this.router.navigate([`${ApplicationRoutes.AdditionalInfo}`]);
  }
}
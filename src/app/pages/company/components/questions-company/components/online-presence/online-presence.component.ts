import { AsyncPipe, NgStyle } from '@angular/common';
import { OnlinePresenceFormGroupService } from './../../form-groups/online-presence-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { CheckboxModule } from 'primeng/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { ImagePreviewComponent } from '@root/shared/components/image-preview/image-preview.component';
import { MatIconModule } from '@angular/material/icon';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-online-presence',
  standalone: true,
  imports: [MatDividerModule, TextInputComponent, CheckboxModule, NgStyle, MatIconModule,
    ReactiveFormsModule, MatProgressBarModule, AsyncPipe],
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
  isSpinning$: Observable<boolean>;

  constructor(private router: Router,
    private onlinePresenceFormGroupService: OnlinePresenceFormGroupService,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
    private spinnerService: SpinnerService) {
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

  async onClickNext() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.onlinePresenceFormGroupService.addFormDataToFirestore(userData, this.uploadedLogo, this.uploadedImage);
        await this.onlinePresenceFormGroupService.addLogoToPostingJobCollection( this.uploadedLogo,this.uploadedImage);
        this.router.navigate([`${ApplicationRoutes.PayAndBenefits}`]);
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.showErrorMessage = true;
        this.cdr.detectChanges();
      }
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  onClickBack(){
    this.router.navigate([`${ApplicationRoutes.AdditionalInfo}`]);
  }
}

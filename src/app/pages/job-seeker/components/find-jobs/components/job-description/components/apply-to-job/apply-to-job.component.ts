import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApllyToJobFormGroupService } from '../../form-groups/apply-to-job-form-group.service';
import { ReactiveFormsModule } from '@angular/forms';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';
import { AsyncPipe, NgStyle } from '@angular/common';
import { AuthService } from '@root/authentication/services/auth.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { Observable } from 'rxjs';



@Component({
  selector: 'app-apply-to-job',
  templateUrl: './apply-to-job.component.html',
  standalone:true,
  styleUrls: ['./apply-to-job.component.scss'],
  imports:[MatDividerModule,TextInputComponent,ReactiveFormsModule,InputTextareaModule, MatIconModule,
    NgStyle, MatProgressSpinnerModule, AsyncPipe],

})
export class ApplyToJobComponent extends  BaseComponent implements OnInit  {
  @Output() closeApply = new EventEmitter<boolean>();
  @Input() jobDescription: any;
  fg:FormGroup;
  uploadedFile: any;
  fileName: string;
  uploadedImage: any;
  imageLink: string;
  fileUrl: any;
  showErrorMessage: boolean;
  isSpinning$: Observable<boolean>;

  constructor (private applytojobgroupservice:ApllyToJobFormGroupService,
    private dialog: MatDialog,
    private authservice:AuthService,
    private spinnerService: SpinnerService
   ) { super() }

  get fileExtensions() {
    return ['.pdf', '.word', '.excl'].join(', ');
  }

  ngOnInit(): void {
    this.fg = this.applytojobgroupservice.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  onFileUploaded(event: any) {
    this.uploadedFile = event.target.files[0];
    this.fileUrl = URL.createObjectURL(this.uploadedFile);
    this.fileName = this.uploadedFile.name;
    this.onDeleteSelectedImage();
  }

  displayFile() {
    this.dialog.open(DocumentViewerComponent, {
      data: this.fileUrl,
      width: '100%',
      height: '100dvh',
      hasBackdrop: true,
      disableClose: true
    });
  }

  onDeleteSelectedImage() {
    this.imageLink = null;
    this.uploadedImage = null;
  }

  onDeleteSelectedFile() {
    this.uploadedFile = null;
  }
  async onClickSubmit() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        this.authservice.setAuthStatus(true);
        const userData = this.fg.value;
        console.log(userData)
        const add =  await this.applytojobgroupservice.addFormDataToFirestore(userData, this.uploadedFile, this.jobDescription.companyName,this.jobDescription.jobTitle,this.jobDescription.profileUrl,this.jobDescription.userId);
        console.log(add)
        console.log('User data added to Firestore successfully');
        this.applytojobgroupservice.createNotification(localStorage.getItem('applyid'))
        this.applytojobgroupservice.fetchNotifications(localStorage.getItem('userId'))
        this.applytojobgroupservice.createNotification1(localStorage.getItem('applyid'))
        this.applytojobgroupservice.fetchNotifications1(localStorage.getItem('userId'))
        const value = false;
        this.closeApply.emit(value);
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.showErrorMessage = true;
      }
    } else {
      this.showErrorMessage = true;
    }
  }


}

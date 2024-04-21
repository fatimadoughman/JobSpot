import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ApllyToJobFormGroupService } from '../../../../form-groups/apply-to-job-form-group.service';
import { ReactiveFormsModule } from '@angular/forms';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-apply-to-job',
  templateUrl: './apply-to-job.component.html',
  standalone:true,
  styleUrls: ['./apply-to-job.component.scss'],
  imports:[MatDividerModule,TextInputComponent,ReactiveFormsModule,InputTextareaModule, MatIconModule, NgStyle]
})
export class ApplyToJobComponent extends  BaseComponent implements OnInit  {
  fg:FormGroup;
  uploadedFile: any;
  fileName: string;
  uploadedImage: any;
  imageLink: string;
  fileUrl: any;

  constructor (private applytojobgroupservice:ApllyToJobFormGroupService,
    private dialog: MatDialog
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

  onClickSubmit() {
    // console.log(this.fg.value)
  }
}

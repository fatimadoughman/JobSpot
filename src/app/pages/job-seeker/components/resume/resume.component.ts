import { NgStyle } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ResumeFormGroupService } from './form-group/resume-form-group.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss'],
  standalone: true,
  imports: [MatIconModule, NgStyle, MatDialogModule,ReactiveFormsModule]
})
export class ResumeComponent implements OnInit {
  visible: boolean = false;
  uploadedFile: any;
  fileName: string;
  fileUrl: any;
  uploadedImage: any;
  imageLink: string;
  fg: FormGroup;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private resumeformgroupservice:ResumeFormGroupService,
  ) { }

  get fileExtensions() {
    return ['.pdf', '.word', '.excl'].join(', ');
  }

  ngOnInit(): void {
    this.fg = this.resumeformgroupservice.getFormGroup();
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

  openChooseTemplate() {
    this.router.navigate([`${ApplicationRoutes.ChooseTemplate}`]);
    this.dialog.closeAll();
  }
}

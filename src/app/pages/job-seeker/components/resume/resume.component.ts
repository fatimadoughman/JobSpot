import { NgStyle } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss'],
  standalone: true,
  imports: [MatIconModule, NgStyle]
})
export class ResumeComponent implements OnInit {
  visible: boolean = false;
  uploadedFile: any;
  fileName: string;
  fileUrl: any;
  uploadedImage: any;
  imageLink: string;

  constructor(private dialogRef: MatDialogRef<ResumeComponent>,
    private router: Router,
    private dialog: MatDialog
  ) { }

  get fileExtensions() {
    return ['.pdf', '.word', '.excl'].join(', ');
  }

  ngOnInit() {
  }

  close() {
    this.dialogRef.close();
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
    this.close();
  }
}

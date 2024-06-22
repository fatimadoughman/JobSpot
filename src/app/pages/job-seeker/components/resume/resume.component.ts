import { NgStyle } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
// import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ResumeFormGroupService } from './form-group/resume-form-group.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { doc, getFirestore, updateDoc } from 'firebase/firestore';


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
  profileLink: string;
  resume: any;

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
  
  ngAfterViewInit() {
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.resumeformgroupservice.getUserDataFromFirestore('Users', userId).then((data) => {
        this.resume = data;
      }).catch((error) => {
        console.error(error);
      });
    }
   console.log(this.resume?.CVUrl)
   console.log('file name:'+this.resume?.CVName)

  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;

}

  async onFileUploaded(event: any) {
    this.uploadedFile = event.target.files[0];
    this.fileUrl = URL.createObjectURL(this.uploadedFile);
    this.fileName = this.uploadedFile.name;
    try {
      this.fileUrl = await this.resumeformgroupservice.addLogoToPostingJobCollection(this.uploadedFile);
      console.log(this.fileUrl)
      const reader = new FileReader();
      reader.onload = (e) => {
        this.profileLink = e.target.result as string;

      };
      reader.readAsDataURL(this.uploadedFile);
    } catch (error) {
      console.error('Error uploading profile:', error);
    }
  }

  displayFile() {
    window.open(this.resume?.CVUrl, '_blank');

    // this.dialog.open(DocumentViewerComponent, {
    //   data: this.resume?.CVUrl,
    //   width: '100%',
    //   height: '100dvh',
    //   hasBackdrop: true,
    //   disableClose: true
    // });
  }

  onDeleteSelectedImage() {
    this.imageLink = null;
    this.uploadedImage = null;
  }

  async onDeleteSelectedFile() {
    this.uploadedFile = null;
    this.resume.CVUrl=''
    const db=getFirestore();
    const userId = localStorage.getItem('docid');
    const messageRef = doc(db, 'Users', userId);

    await updateDoc(messageRef, {
     CVUrl: "",
     CVName: ''
    });
  }

  openChooseTemplate() {
    this.router.navigate([`${ApplicationRoutes.ChooseTemplate}`]);
    this.dialog.closeAll();
  }



}

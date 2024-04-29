import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import {MatTooltipModule} from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { ImagePreviewComponent } from '@root/shared/components/image-preview/image-preview.component';
import { NgStyle } from '@angular/common';
import { OnlinePresenceFormGroupService } from '@root/pages/company/components/questions-company/form-groups/online-presence-form-group.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';


@Component({
  selector: 'app-jobseeker-profile',
  templateUrl: './jobseeker-profile.component.html',
  styleUrls: ['./jobseeker-profile.component.scss'],
  standalone:true,
 imports:[MatDividerModule, MatIcon, MatTooltipModule, NgStyle, ReactiveFormsModule, ResumeComponent]
})
export class jobseekerProfileComponent implements OnInit {
  fg: FormGroup;
  uploadedImage: any;
  uploadedProfile: any;
  uploadedFile: any;
  imageLink: string;
  profileLink: string;
  fileName: string;
  fileUrl: any;


   cardimprove: {title: string, desc: string, path: string}[] = [
    {
      title: "Qualifications",
      desc: "Tune the qualifications we'll use to match you to jobs.",
      path:ApplicationRoutes.Qualification
    },
    {
      title: "Job preferences",
      desc: "Save specific details like minimum desired pay and schedule.",
      path: ApplicationRoutes.JobPreference
    },
    {
      title: "Hide jobs with these details",
      desc: "Manage the qualifications or preferences used to hide jobs from your search.",
      path: ApplicationRoutes.HideJob
    },
    {
      title: "Ready to work",
      desc: "Let employers know that you're available to start working as soon as possible.",
      path: ApplicationRoutes.ReadyToWork
    }
  ];



  constructor(private router:Router,
    private cdr: ChangeDetectorRef,
    private dialog: MatDialog,
    private onlinePresenceFormGroupService: OnlinePresenceFormGroupService,
  ) { }

  get imageExtensions() {
    return ['.jpeg', '.png', '.svg', '.jpg', '.webp'].join(', ');
  }

  get fileExtensions() {
    return ['.pdf', '.word', '.excl'].join(', ');
  }

  ngOnInit(): void {
    const targetElement = document.getElementById('profile')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    this.fg = this.onlinePresenceFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  gotoPath(path: string) {
    this.router.navigate([path]);
  }

  onProfileUploaded(event: any) {
    this.uploadedProfile = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      this.profileLink = e.target.result as string;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(this.uploadedProfile);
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

  onDeleteSelectedProfile() {
    this.profileLink = null;
    this.uploadedProfile = null;
  }

  editinfo(){
    this.router.navigate([`${ApplicationRoutes.JobSeekerEditProfile}`]);
  }

  openChooseTemplate() {
    this.router.navigate([`${ApplicationRoutes.ChooseTemplate}`]);
  }

}



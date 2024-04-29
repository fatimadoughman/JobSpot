import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import {MatTooltipModule} from '@angular/material/tooltip';
import { NgStyle } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';
import { JobSeekerProfilePhotoFormGroupService } from '../form-groups/job-seeker-profile-photo-form-group.service';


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
    private jobSeekerProfilePhotoFormGroupService: JobSeekerProfilePhotoFormGroupService,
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
    this.fg = this.jobSeekerProfilePhotoFormGroupService.getFormGroup();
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
      console.log(this.fg.value)
    };
    reader.readAsDataURL(this.uploadedProfile);
    this.onDeleteSelectedFile();
    console.log(this.fg.value)
  }

  onDeleteSelectedFile() {
    this.uploadedFile = null;
  }

  editinfo(){
    this.router.navigate([`${ApplicationRoutes.JobSeekerEditProfile}`]);
  }

  openChooseTemplate() {
    this.router.navigate([`${ApplicationRoutes.ChooseTemplate}`]);
  }

}



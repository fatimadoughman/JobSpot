import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { AsyncPipe, NgStyle } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';
import { JobSeekerProfilePhotoFormGroupService } from '../form-groups/job-seeker-profile-photo-form-group.service';
import { getStorage } from 'firebase/storage';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ResumeFormGroupService } from '@root/pages/job-seeker/components/resume/form-group/resume-form-group.service';


@Component({
  selector: 'app-jobseeker-profile',
  templateUrl: './jobseeker-profile.component.html',
  styleUrls: ['./jobseeker-profile.component.scss'],
  standalone:true,
 imports:[MatDividerModule, MatIcon, NgStyle, ReactiveFormsModule, ResumeComponent,
  AsyncPipe, MatProgressSpinnerModule]
})
export class jobseekerProfileComponent implements OnInit {
  storage = getStorage();
  fg: FormGroup;
  uploadedImage: any;
  uploadedProfile: any;
  uploadedFile: any;
  imageLink: string;
  profileLink: string;
  isSpinning$: Observable<boolean>;
  jobSeekerInfo: any;
  profileUrl: string;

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
    // {
    //   title: "Hide jobs with these details",
    //   desc: "Manage the qualifications or preferences used to hide jobs from your search.",
    //   path: ApplicationRoutes.HideJob
    // },
    {
      title: "Ready to work",
      desc: "Let employers know that you're available to start working as soon as possible.",
      path: ApplicationRoutes.ReadyToWork
    }
  ];
  go: { [x: string]: any; };

  constructor(private router:Router,
    private cdr: ChangeDetectorRef,
    private jobSeekerProfilePhotoFormGroupService: JobSeekerProfilePhotoFormGroupService,
    private spinnerService: SpinnerService,
    private resumeformgroupservice:ResumeFormGroupService,
  ) { }

  get imageExtensions() {
    return ['.jpeg', '.png', '.svg', '.jpg', '.webp'].join(', ');
  }

  async ngOnInit(): Promise<void> {
    const targetElement = document.getElementById('profile')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
      this.spinnerService.startSpinner();
      this.isSpinning$ = this.spinnerService.getSpinner();
      this.fg = this.jobSeekerProfilePhotoFormGroupService.getFormGroup();
      const userId = localStorage.getItem('docid');
    if (userId) {
        this.jobSeekerInfo = await this.jobSeekerProfilePhotoFormGroupService.getUserDataFromFirestore('Users', userId);
       this.go=await this.resumeformgroupservice.getUserDataFromFirestoree('Users', userId);
        console.log(this.go)
        console.log(this.jobSeekerInfo)
      }
    // this.patchForm();
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }



  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  gotoPath(path: string) {
    this.router.navigate([path]);
  }

  async onProfileUploaded(event: any) {
    this.uploadedProfile = event.target.files[0];
    if (!this.uploadedProfile) {
      console.error('No file selected for upload.');
      return;
    }

    try {
      this.profileUrl = await this.jobSeekerProfilePhotoFormGroupService.addLogoToPostingJobCollection(this.uploadedProfile);
      // this.profileUrl = await this.jobSeekerProfilePhotoFormGroupService.getProfileUrl(this.uploadedProfile);
      console.log(this.profileUrl)
      this.cdr.detectChanges();
      const reader = new FileReader();
      reader.onload = (e) => {
        this.profileLink = e.target.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsDataURL(this.uploadedProfile);
    } catch (error) {
      console.error('Error uploading profile:', error);
    }

    this.onDeleteSelectedFile();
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



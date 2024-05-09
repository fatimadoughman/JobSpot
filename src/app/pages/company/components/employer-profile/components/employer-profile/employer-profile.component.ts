import { EmployerProfileFormGroupService } from './../../form-groups/employer-profile-form-group.service';
import { NgStyle } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-employer-profile',
  templateUrl: './employer-profile.component.html',
  styleUrls: ['./employer-profile.component.scss'],
  standalone: true,
  imports: [MatDividerModule, MatIcon, NgStyle, ReactiveFormsModule]
})
export class EmployerProfileComponent implements OnInit {
  fg: FormGroup;
  uploadedImage: any;
  uploadedProfile: any;
  uploadedFile: any;
  imageLink: string;
  profileLink: string;
  isEditModeOverview: boolean = false
  isEditModeAbout: boolean = false

  constructor(private router: Router,
    private cdr: ChangeDetectorRef,
    private employerProfileFormGroupService: EmployerProfileFormGroupService,
  ) { }

  get imageExtensions() {
    return ['.jpeg', '.png', '.svg', '.jpg', '.webp'].join(', ');
  }

  ngOnInit(): void {
    const targetElement = document.getElementById('profile')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    this.fg = this.employerProfileFormGroupService.getFormGroup();
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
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
    this.router.navigate([`${ApplicationRoutes.EmployerEditProfile}`]);
  }

  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
    console.log(this.fg.value);
  }

  onClickEditOverview() {
    this.isEditModeOverview = true;
  }

  onClickCancelOverview() {
    this.isEditModeOverview = false;
  }

  onClickEditAbout() {
    this.isEditModeAbout = true;
  }

  onClickCancelAbout() {
    this.isEditModeAbout = false;
  }

}

import { Component, ViewChild } from '@angular/core';
import { SearchBoxComponent } from '../../../search-box/search-box.component';
import { RouterOutlet } from '@angular/router';
import { AllJobsComponent } from '../all-jobs/all-jobs.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { SearchBoxFormGroupService } from '../../../search-box/form-groups/search-box-form-group.service';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';

@Component({
  selector: 'app-find-jobs',
  standalone: true,
  imports: [SearchBoxComponent, RouterOutlet, AllJobsComponent, FooterComponent,ReactiveFormsModule],
  templateUrl: './find-jobs.component.html',
  styleUrl: './find-jobs.component.scss'
})
export class FindJobsComponent {


  titlefindjob: string = "dream job";
  descrfind: string = "Find your next career at companies like HubSpot, Nike, and Dropbox";
  examplefind: string = "Popular: UI Designer, UX Researcher, Android, Admin";
  placeholderfind: string = "Job title or keyword";
  widthfind: number = 280;
  fg: FormGroup;

  @ViewChild(AllJobsComponent) allJobsComponent: AllJobsComponent;

  constructor(
    private searchBoxFormGroupService: SearchBoxFormGroupService,
    private authservice: AuthService
  ) {}

  ngOnInit() {
    this.authservice.checkAuthOnInit();
    const targetElement = document.getElementById('find-jobs');
    if (targetElement) {
      targetElement.scrollIntoView({ block: "end" });
    }
    this.fg = this.searchBoxFormGroupService.getFormGroup();

  }

  onSearch(event: { jobTitle: string, city: string }) {
    this.allJobsComponent.filterJobs(event);
  }

  onClearInput() {
    console.log("Input cleared!");
    this.displayAllJobs();
  }

  displayAllJobs() {
    this.allJobsComponent.fetchJobs();
  }






}

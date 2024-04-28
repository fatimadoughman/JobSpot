import { Component } from '@angular/core';
import { SearchBoxComponent } from '../../../search-box/search-box.component';
import { RouterOutlet } from '@angular/router';
import { AllJobsComponent } from '../all-jobs/all-jobs.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';

@Component({
  selector: 'app-find-jobs',
  standalone: true,
  imports: [SearchBoxComponent, RouterOutlet, AllJobsComponent, FooterComponent],
  templateUrl: './find-jobs.component.html',
  styleUrl: './find-jobs.component.scss'
})
export class FindJobsComponent {

  titlefindjob:string="dream job"
  descrfind:string="Find your next career at companies like HubSpot, Nike, and Dropbox"
  examplefind:string="Popular: UI Designer, UX Researcher, Android, Admin"
  placeholderfind:string="Job title or keyword"
  widthfind:number=280

  ngOnInit() {
    const targetElement = document.getElementById('find-jobs')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }
}

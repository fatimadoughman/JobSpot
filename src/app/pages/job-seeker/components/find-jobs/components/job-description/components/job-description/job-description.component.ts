import { Component, OnInit } from '@angular/core';
import { JobInfoComponent } from '../job-info/job-info.component';
import { CompanyOverviewComponent } from '../company-overview/company-overview.component';
import { ApplyToJobComponent } from '../apply-to-job/apply-to-job.component';
import { JobTitleComponent } from '../job-title/job-title.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';



@Component({
  selector: 'app-job-description',
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.css'],
  standalone:true,
  imports:[CompanyOverviewComponent,ApplyToJobComponent,JobInfoComponent,JobTitleComponent,FooterComponent],
})
export class JobDescriptionComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

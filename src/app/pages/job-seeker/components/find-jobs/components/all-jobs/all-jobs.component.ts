import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { PostedJobsFormGroupService } from '@root/pages/company/components/posted-jobs/form-groups/posted-jobs-form-group.service';


@Component({
  selector: 'app-all-jobs',
  standalone: true,
  imports: [TableModule, ButtonModule, MatDividerModule],
  templateUrl: './all-jobs.component.html',
  styleUrl: './all-jobs.component.scss'
})
export class AllJobsComponent implements OnInit {
  tableData: any[] = [];
  filteredData: any[] = [];
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;

  constructor(
    private router: Router,
    private postedJobsFormGroupService: PostedJobsFormGroupService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.fetchJobs();
  }

  async fetchJobs() {
    try {
      const jobs = await this.postedJobsFormGroupService.getAllPostedJobsFromFirestorey('postingjob');
      this.tableData = jobs.map(job => ({
        jobTitle: job.jobtitle || '',
        companyName: job.companyname || '',
        location: job.describe?.rolelocation || '',
        jobType: job.include?.time || '',
        category: job.describe?.skills || '',
        language: job.language || '',
        country:job.country,
        logo: job.logoUrl || '',
        describe: {
        jobdesc:job.describe?.jobdesc
        },
        compansation: {
          min: job.compansation?.min || '',
          max: job.compansation?.max || '',
          rate: job.compansation?.rate?.value || '',
          single: job.compansation?.single || '',
        },
        numberOfPositions: job.nbofposition || '',
        periodOfExpire: job.periodofexp?.name || '',
        schedule: job.schedule?.name || '',
        userId: job.userId || '',
        imageUrl:job.imageUrl  || ''
      }));

      this.filteredData = this.tableData;
      this.totalCount = this.tableData.length;
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  }

  filterJobs(searchParams: { jobTitle: string, location: string }) {
    const { jobTitle, location } = searchParams;
    this.filteredData = this.tableData.filter(job =>
      job.jobTitle.toLowerCase().includes(jobTitle.toLowerCase()) &&
      (!location || job.location?.toLowerCase().includes(location.toLowerCase()))
    );
    this.totalCount = this.filteredData.length;
    this.cdr.detectChanges();
  }

  openJobDescription(jobData: any) {
    if (jobData) {
        // Assuming 'JobDescription' route accepts a parameter for job data
        this.router.navigate([`${ApplicationRoutes.JobDescription}`, { data: JSON.stringify(jobData) }]);
    } else {
        console.error("Job data is null or undefined.");
    }
}

}

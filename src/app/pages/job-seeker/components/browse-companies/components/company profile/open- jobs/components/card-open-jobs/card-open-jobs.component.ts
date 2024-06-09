import { Component, Input, OnInit } from '@angular/core';
import { PostedJobsFormGroupService } from '@root/pages/company/components/posted-jobs/form-groups/posted-jobs-form-group.service';

@Component({
  selector: 'app-card-open-jobs',
  templateUrl: './card-open-jobs.component.html',
  styleUrls: ['./card-open-jobs.component.scss'],
  standalone:true
})
export class CardOpenJobsComponent implements OnInit {

@Input() icon: string;
@Input() title: string;
@Input() location: string;
@Input() buttons:{text:string,bgcolor:string,color:string,border:string}[];
tableData: any[] = [];
filteredData: any[] = [];

  totalCount: number;
  constructor(private postedJobsFormGroupService:PostedJobsFormGroupService) { }
  ngOnInit(): void {
    if (this.tableData.length === 0) {
      this.fetchJobs();
    }
  }

  async fetchJobs() {
    try {
      const jobs = await this.postedJobsFormGroupService.getAllPostedJobsFromFirestorey('postingjob');
      console.log(jobs);
      this.tableData = jobs.map(job => {
        return {
          jobTitle: job.jobtitle || '',
          companyName: job.companyname || '',
          location: job.describe?.rolelocation || '',
          jobType: job.include?.time || '',
          category: job.describe?.skills || '',
          language: job.language || '',
          country: job.country || '',
          logo: job.logoUrl || '',
          describe: {
            jobdesc: job.describe?.jobdesc || ''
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
          imageUrl: job.imageUrl || '',
        };
      });

      this.filteredData = this.tableData;
      console.log(this.filteredData);
      this.totalCount = this.tableData.length;
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  }

  trackByJob( job: any): string {
    return job.jobTitle;
  }

}

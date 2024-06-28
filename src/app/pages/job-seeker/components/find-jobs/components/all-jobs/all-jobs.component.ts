import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { PostedJobsFormGroupService } from '@root/pages/company/components/posted-jobs/form-groups/posted-jobs-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';


@Component({
  selector: 'app-all-jobs',
  standalone: true,
  imports: [TableModule, ButtonModule, MatDividerModule, AsyncPipe, MatProgressSpinnerModule],
  templateUrl: './all-jobs.component.html',
  styleUrl: './all-jobs.component.scss'
})
export class AllJobsComponent implements OnInit {
  tableData: any[] = [];
  filteredData: any[] = [];
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;
  isSpinning$: Observable<boolean>;

  constructor(
    private router: Router,
    private postedJobsFormGroupService: PostedJobsFormGroupService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService
  ) {}

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.fetchJobs();
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }

  async fetchJobs() {
    try {

      const [jobs, companies] = await Promise.all([
        this.postedJobsFormGroupService.getAllPostedJobsFromFirestorey('postingjob'),
        this.postedJobsFormGroupService.getAllCompaniesFromFirestore()
      ]);


      const companyMap = new Map(companies.map(company => [company.question?.aboutcompany?.companyName, company]));

      this.tableData = jobs.map(job => {
        const company = companyMap.get(job.companyname) || {};
        const aboutCompany = company.question?.aboutcompany || {};
        const additionalInfo = company.question?.additionalinfo || {};
        const payAndBenefits = company.payandbenefits || {};
        const onlinepresence = company.question?.onlinepresence || {};
        const takeFirstTwoWords = (text: string) => text.split(' ').slice(0, 4).join(' ');
        return {
          jobTitle: job.jobtitle || '',
          companyName: job.companyname || '',
          location: job.describe?.rolelocation || '',
          counter: company.counter || '',
          jobType: job.include?.time || '',
          skill0 : takeFirstTwoWords(  job.describe?.skill0 || '') +'...',
          category: [
            job.describe?.skill0 || '',
           job.describe?.skill1 || '',
           job.describe?.skill2 || '',
          ] || [],
          resp: [
            job.include?.resp0 || '',
            job.include?.resp1 || '',
            job.include?.resp2 || '',
          ] || [],
          language: job.language || '',
          country: job.country || '',
          profileUrl: job?.profileUrl || '',
          website: additionalInfo.website || '',
          yearFounded: aboutCompany?.yearFounded || '',
          jobDomain: aboutCompany.jobDomain || '',
          jobLocation: aboutCompany.jobLocation || '',
          companySize: additionalInfo.companySize || '',
          description: additionalInfo.description || '',
          benefits: payAndBenefits.benefits || [],
          minPay: payAndBenefits.minPay || '',
          paymentUnit: payAndBenefits.paymentUnit?.name || '',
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

            email: company.email || '',
            name: company.name || '',
            type: company.type || '',
            uid: company.uid || '',
            facebook: onlinepresence.facebook || '',
            linkedIn: onlinepresence.linkedIn || '',
            others: company.onlinepresence?.others || ''
        }
      });
      console.log("Table Data:", this.tableData);
      this.filteredData = this.tableData;
      this.totalCount = this.tableData.length;
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  }

  filterJobs(searchParams: { jobTitle: string,city:any}) {
    const { jobTitle, city } = searchParams;
    this.filteredData = this.tableData.filter(job =>
      job.jobTitle.toLowerCase().includes(jobTitle.toLowerCase()) ||
      (job.country .includes(city))
    );
    this.totalCount = this.filteredData.length;
    this.cdr.detectChanges();
  }

  openJobDescription(jobData: any) {
    if (jobData) {
        this.router.navigate([`${ApplicationRoutes.JobDescription}`, { data: JSON.stringify(jobData) }]);
    } else {
        console.error("Job data is null or undefined.");
    }
}

}

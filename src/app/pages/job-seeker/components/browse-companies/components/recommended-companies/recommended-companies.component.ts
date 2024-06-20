import { AsyncPipe, NgClass } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {   Router } from '@angular/router';
import { CardfeatureComponent } from '@root/landing/featured jobs/cardfeature/cardfeature.component';
import { FeaturedJobsComponent } from '@root/landing/featured jobs/featured-jobs/featured-jobs.component';
import { PostedJobsFormGroupService } from '@root/pages/company/components/posted-jobs/form-groups/posted-jobs-form-group.service';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { ref, getStorage, getDownloadURL } from 'firebase/storage';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-recommended-companies',
  standalone: true,
  imports: [CardfeatureComponent ,FeaturedJobsComponent, NgClass, AsyncPipe, MatProgressSpinnerModule],
  templateUrl: './recommended-companies.component.html',
  styleUrls: ['./recommended-companies.component.scss']
})
export class RecommendedCompaniesComponent {
  currentIndex = 0;
  slotsToShow = 6;
  filteredCompanies: any[] = [];
  tableData: any[] = [];
  filteredData: any[] = [];
  totalCount: number = 0;
  jobDescription: any;
  isSpinning$: Observable<boolean>;

  get isNextButtonDisabled() {
    return !(this.currentIndex + this.slotsToShow < this.filteredCompanies.length);
  }

  get isPreviousButtonDisabled() {
    return !(this.currentIndex - this.slotsToShow >= 0);
  }

  get isFirstButtonDisabled() {
    return this.currentIndex === 0;
  }

  get isLastButtonDisabled() {
    return this.currentIndex + this.slotsToShow >= this.filteredCompanies.length;
  }

  constructor(
    private router: Router,
    private postedJobsFormGroupService: PostedJobsFormGroupService,
    private cdr: ChangeDetectorRef,
    private spinnerService: SpinnerService

  ) {}

  async ngOnInit(): Promise<void> {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    await this.fetchJobs();
    this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
  }
  async fetchJobs() {
    try {
      const companies = await this.postedJobsFormGroupService.getAllCompaniesFromFirestore();

      const companyPromises = companies.map(async company => {
        try {
          const logoRef = ref(getStorage(), company?.question?.profileUrl);
          const profileUrl = await getDownloadURL(logoRef);
          const aboutCompany = company?.question?.aboutcompany || {};
          const additionalInfo = company?.question?.additionalinfo || {};
          const payAndBenefits = company?.payandbenefits || {};
          const onlinePresence = company?.onlinepresence || {};
          const imageRef = ref(getStorage(), company?.question?.imageUrl);
          const imageUrl = await getDownloadURL(imageRef);
          return {
            icon: profileUrl,
            logo:profileUrl,
            companyName: aboutCompany?.companyName || '',
            jobTitle: aboutCompany?.companyName||'',
            location: aboutCompany?.jobLocation || '',
            yearFounded: aboutCompany?.yearFounded || '',
            description: additionalInfo?.description?.split(' ').slice(0, 10).join(' ') || '',
            companySize: additionalInfo?.companySize || '',
            website: additionalInfo?.website || '',
            benefits: payAndBenefits?.benefits || [],
            minPay: payAndBenefits?.minPay || '',
            paymentUnit: payAndBenefits?.paymentUnit?.name || '',
            jobType: company?.include?.time || '',
            category: company?.describe?.skills || '',
            language: company?.language || '',
            country: aboutCompany?.jobLocation || '',
            imageUrl: imageUrl|| '',
            describe: {
              companydesc: company?.describe?.companydesc || ''
            },
            compansation: {
              min: company?.compansation?.min || '',
              max: company?.compansation?.max || '',
              rate: company?.compansation?.rate?.value || '',
              single: company?.compansation?.single || '',
            },
            numberOfPositions: company?.nbofposition || '',
            periodOfExpire: company?.periodofexp?.name || '',
            schedule: company?.schedule?.name || '',
            userId: company?.userId || '',
            email: company?.email || '',
            name: company?.name || '',
            type: company?.type || '',
            uid: company?.uid || '',
            onlinePresence: {
              facebook: onlinePresence?.facebook || '',
              linkedIn: onlinePresence?.linkedIn || '',
              others: onlinePresence?.others || ''
            },
            buttons: [{ text: aboutCompany?.jobLocation || '', bgcolor: 'rgb(254, 240, 207)', color: '#FFB836' }],
            counter: company?.counter || ''
          };
        } catch (err) {
          console.error('Error fetching logo URL:', err);
          return null; // Return null in case of an error
        }
      });

      this.filteredCompanies = (await Promise.all(companyPromises)).filter(company => company !== null);
      this.tableData = [...this.filteredCompanies];
      this.filteredData = [...this.filteredCompanies];
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  }


  filterJobs(searchParams: { jobTitle: string; city: string }) {
    console.log('Search Parameters:', searchParams);
    const { jobTitle, city } = searchParams;
    if (!jobTitle && !city) {
      this.filteredData = [...this.tableData];
    } else {
      this.filteredData = this.tableData.filter((company: any) => {
        const titleMatch = company.jobTitle.toLowerCase().includes(jobTitle.toLowerCase());
        const cityMatch = company.location.toLowerCase().includes(city.toLowerCase());
        return titleMatch || cityMatch;
      });
    }

    this.cdr.detectChanges();
  }







  openCompanyProfile(jobData: any) {
    if (jobData) {
        this.router.navigate([`${ApplicationRoutes.CompanyProfile}`, { data: JSON.stringify(jobData) }]);
    } else {
        console.error("Job data is null or undefined.");
    }
}
  updateVisiblefilteredCompanies(direction: string) {
    if (direction === 'first') {
      this.currentIndex = 0;
    } else if (direction === 'previous') {
      this.currentIndex -= this.slotsToShow;
    } else if (direction === 'next') {
      this.currentIndex += this.slotsToShow;
    } else if (direction === 'last') {
      this.currentIndex = this.filteredCompanies.length - this.slotsToShow;
    }
  }
}

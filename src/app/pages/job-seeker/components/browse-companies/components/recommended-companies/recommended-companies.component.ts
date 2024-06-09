import { NgClass } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CardfeatureComponent } from '@root/landing/featured jobs/cardfeature/cardfeature.component';
import { FeaturedJobsComponent } from '@root/landing/featured jobs/featured-jobs/featured-jobs.component';
import { PostedJobsFormGroupService } from '@root/pages/company/components/posted-jobs/form-groups/posted-jobs-form-group.service';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ref, getStorage, getDownloadURL } from 'firebase/storage';

@Component({
  selector: 'app-recommended-companies',
  standalone: true,
  imports: [CardfeatureComponent ,FeaturedJobsComponent, NgClass],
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
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {
    await this.fetchJobs();
  }

  async fetchJobs() {
    try {
      const companies = await this.postedJobsFormGroupService.getAllCompaniesFromFirestore();

      this.filteredCompanies = await Promise.all(
        companies.map(async company => {
          try {
            const logoRef = ref(getStorage(), company?.question?.logoUrl);
            const logoUrl = await getDownloadURL(logoRef);

            return {
              icon: logoUrl,
              location: company?.question?.aboutcompany?.jobLocation,
              jobTitle: company?.question?.aboutcompany?.companyName,
              counter:company?.counter,
              description: company.question?.additionalinfo?.description
                .split(' ')
                .slice(0, 10)
                .join(' '),
              buttons: [{ text: company?.question?.aboutcompany?.jobLocation, bgcolor: 'rgb(254, 240, 207)', color: '#FFB836' }],

            };
          } catch (error) {
            console.error('Error fetching logo:', error);
            return null;
          }
        })
      );

      this.filteredCompanies = this.filteredCompanies.filter(company => company !== null);
      this.tableData = [...this.filteredCompanies];
      this.filteredData = [...this.filteredCompanies];
  


    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  }

  filterJobs(searchParams: { jobTitle: string; city: string }) {
    console.log('Search Parameters:', searchParams);
    const { jobTitle, city } = searchParams;

    // If search parameters are empty, show all jobs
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

  openCompanyProfile() {
    this.router.navigate([`${ApplicationRoutes.CompanyProfile}`]);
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

import { Component, ViewChild, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { SearchBoxComponent } from '../../../search-box/search-box.component';
import { RecommendedCompaniesComponent } from '../recommended-companies/recommended-companies.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { CompanyProfileComponent } from '../company profile/company-profile/company-profile.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchBoxFormGroupService } from '../../../search-box/form-groups/search-box-form-group.service';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-browse-companies',
  standalone: true,
  imports: [SearchBoxComponent, RecommendedCompaniesComponent, FooterComponent, CompanyProfileComponent, ReactiveFormsModule],
  templateUrl: './browse-companies.component.html',
  styleUrls: ['./browse-companies.component.scss']
})
export class BrowseCompaniesComponent implements OnInit {
  titlebrowse: string = "dream company";
  describbrowse: string = "Find and explore the dream companies where you envision your future career path unfolding.";
  examplebrowse: string = "Popular : Twitter, Microsoft, Apple, Facebook";
  placeholderbrowse: string = "Company name or keyword";
  fg: FormGroup;

  @ViewChild(RecommendedCompaniesComponent) recommendedComponent: RecommendedCompaniesComponent;
  jobDescription: any;

  constructor(private searchBoxFormGroupService: SearchBoxFormGroupService,private route:ActivatedRoute) {}

  ngOnInit() {
    const targetElement = document.getElementById('browse-companies');
    if (targetElement) {
      targetElement.scrollIntoView({ block: "end" });
    }
    this.fg = this.searchBoxFormGroupService.getFormGroup();
    this.route.paramMap.subscribe((params: ParamMap) => {
      const jobData = params.get('data');
      this.jobDescription = JSON.parse(jobData);
    });
    this.setupFormListeners();
  }

  setupFormListeners() {
    this.fg.valueChanges.subscribe((value) => {
      this.recommendedComponent.filterJobs(value);
    });
  }

  onSearchh(event: { jobTitle: string, city: string }) {
    this.recommendedComponent.filterJobs(event);
  }

  onClearInput() {
    this.recommendedComponent.filterJobs({ jobTitle: '', city: '' });
  }
}

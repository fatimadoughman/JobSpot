import { Component, ViewChild } from '@angular/core';
import { SearchBoxComponent } from '../../../search-box/search-box.component';
import { RecommendedCompaniesComponent } from '../recommended-companies/recommended-companies.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { CompanyProfileComponent } from '../company profile/company-profile/company-profile.component';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SearchBoxFormGroupService } from '../../../search-box/form-groups/search-box-form-group.service';


@Component({
  selector: 'app-browse-companies',
  standalone: true,
  imports: [SearchBoxComponent,RecommendedCompaniesComponent,FooterComponent,CompanyProfileComponent,ReactiveFormsModule],
  templateUrl: './browse-companies.component.html',
  styleUrl: './browse-companies.component.scss'
})

export class BrowseCompaniesComponent {
titlebrowse:string="dream company"
describbrowse:string="Find and explore the dream companies where you envision your future career path unfolding."
examplebrowse:string="Popular : Twitter, Microsoft, Apple, Facebook"
placeholderbrowse:string="Company name or keyword"
fg: FormGroup;
@ViewChild(RecommendedCompaniesComponent) recommendedComponent: RecommendedCompaniesComponent;
ngOnInit() {
  const targetElement = document.getElementById('browse-companies')
    if (targetElement) {
      targetElement.scrollIntoView({ block: "end" });
    }
    this.fg = this.searchBoxFormGroupService.getFormGroup();
}


displayAllJobs() {
  this.recommendedComponent.fetchJobs
}
onSearchh(event: { title: string }) {
  const searchParams = { title: event.title };
  this.recommendedComponent.filterJobs(searchParams);
}


onClearInput() {
  this.recommendedComponent.fetchJobs();
}

constructor(private searchBoxFormGroupService:SearchBoxFormGroupService,){}
}

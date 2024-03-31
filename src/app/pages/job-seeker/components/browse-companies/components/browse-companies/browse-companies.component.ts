import { Component } from '@angular/core';
import { SearchBoxComponent } from '../../../search-box/search-box.component';
import { RecommendedCompaniesComponent } from '../recommended-companies/recommended-companies.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';

@Component({
  selector: 'app-browse-companies',
  standalone: true,
  imports: [SearchBoxComponent,RecommendedCompaniesComponent,FooterComponent],
  templateUrl: './browse-companies.component.html',
  styleUrl: './browse-companies.component.scss'
})
export class BrowseCompaniesComponent {

titlebrowse:string="dream company"
describbrowse:string="Find and explore the dream companies where you envision your future career path unfolding."
examplebrowse:string="Popular : Twitter, Microsoft, Apple, Facebook"
placeholderbrowse:string="Company name or keyword"

}

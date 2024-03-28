import { Component } from '@angular/core';
import { CardfeatureComponent } from '@root/landing/featured jobs/cardfeature/cardfeature.component';
import { FeaturedJobsComponent } from '@root/landing/featured jobs/featured-jobs/featured-jobs.component';

@Component({
  selector: 'app-recommended-companies',
  standalone: true,
  imports: [CardfeatureComponent,FeaturedJobsComponent],
  templateUrl: './recommended-companies.component.html',
  styleUrl: './recommended-companies.component.scss'
})
export class RecommendedCompaniesComponent {

}

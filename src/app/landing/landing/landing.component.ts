import { Component } from '@angular/core';
import { DiscoverMoreComponent } from '../discover-more/discover-more.component';
import { ExploreByCategoryComponent } from '../explore-by-category/explore-by-category/explore-by-category.component';
import { StartPostingComponent } from '../start-posting/start-posting.component';
import { FeaturedJobsComponent } from '../featured-jobs/featured-jobs.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [DiscoverMoreComponent, ExploreByCategoryComponent, StartPostingComponent, FeaturedJobsComponent, FooterComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {

}

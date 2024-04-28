import { Component } from '@angular/core';
import { DiscoverMoreComponent } from '../discover-more/discover-more.component';
import { ExploreByCategoryComponent } from '../explore-by-category/explore-by-category/explore-by-category.component';
import { StartPostingComponent } from '../start-posting/start-posting.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { FeaturedJobsComponent } from '../featured jobs/featured-jobs/featured-jobs.component';


@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [DiscoverMoreComponent, ExploreByCategoryComponent, StartPostingComponent, FooterComponent,FeaturedJobsComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent {

  ngOnInit() {
    const targetElement = document.getElementById('landing')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }

}

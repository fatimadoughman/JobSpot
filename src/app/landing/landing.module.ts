import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { LandingComponent } from './landing/landing.component';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DiscoverMoreComponent } from './discover-more/discover-more.component';
import { ExploreByCategoryComponent } from './explore-by-category/explore-by-category/explore-by-category.component';
import { StartPostingComponent } from './start-posting/start-posting.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { CardCategoryComponent } from './explore-by-category/card-category/card-category.component';
import { FeaturedJobsComponent } from './featured jobs/featured-jobs/featured-jobs.component';
import { CardfeatureComponent } from './featured jobs/cardfeature/cardfeature.component';



const routes: Routes = [
  {
    path: ApplicationRoutes.Empty,
    component: LandingComponent
  }];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    DiscoverMoreComponent,
    ExploreByCategoryComponent,
    StartPostingComponent,
    FooterComponent,
    LandingComponent,
    CardCategoryComponent,
    FeaturedJobsComponent,
    CardfeatureComponent

  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
    providers: [],
})
export class LandingModule { }

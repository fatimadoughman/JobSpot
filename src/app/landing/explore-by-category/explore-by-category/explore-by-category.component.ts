import { Component } from '@angular/core';
import { CardCategoryComponent } from '../card-category/card-category.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';

@Component({
  selector: 'app-explore-by-category',
  standalone: true,
  imports: [CardCategoryComponent],
  templateUrl: './explore-by-category.component.html',
  styleUrl: './explore-by-category.component.scss'
})
export class ExploreByCategoryComponent {

  cardCategory: {icon: string, title: string, jobsAvailable: number}[] = [
    {
      icon: 'design_services',
      title: 'Design',
      jobsAvailable: 235
    },
    {
      icon: 'signal_cellular_alt',
      title: 'Sales',
      jobsAvailable: 756
    },
    {
      icon: 'campaign',
      title: 'Marketing',
      jobsAvailable: 140
    },
    {
      icon: 'account_balance_wallet',
      title: 'Finance',
      jobsAvailable: 325
    },
    {
      icon: 'monitor',
      title: 'Technology',
      jobsAvailable: 436
    },
    {
      icon: 'code',
      title: 'Engineering',
      jobsAvailable: 542
    },
    {
      icon: 'business_center',
      title: 'Business',
      jobsAvailable: 211
    },
    {
      icon: 'groups',
      title: 'Human Resource',
      jobsAvailable: 346
    }
  ];

  constructor(private router: Router) { }

  navigateToSignUp(){
    this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.SignUp}`]);
  }
}

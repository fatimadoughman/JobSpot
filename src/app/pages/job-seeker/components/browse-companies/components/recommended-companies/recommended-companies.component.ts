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

  cardbrowse:{icon: string, title: string ,description:string,buttons:{text:string,bgcolor:string,color:string}[]}[] = [
    {
        icon:'assets/images/svg-icons/browsecompanies.svg',
        title: 'Nomad',
        description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
        buttons: [
          { text: 'Bussiness Service', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
        ]
    },
    
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Nomad',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Nomad',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Nomad',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Nomad',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Nomad',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    }
    ]

}

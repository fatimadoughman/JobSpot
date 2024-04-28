import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CardfeatureComponent } from '@root/landing/featured jobs/cardfeature/cardfeature.component';
import { FeaturedJobsComponent } from '@root/landing/featured jobs/featured-jobs/featured-jobs.component';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-recommended-companies',
  standalone: true,
  imports: [CardfeatureComponent ,FeaturedJobsComponent, NgClass],
  templateUrl: './recommended-companies.component.html',
  styleUrl: './recommended-companies.component.scss'
})
export class RecommendedCompaniesComponent {

  currentIndex = 0;
  slotsToShow = 6;

  get isNextButtonDisabled() {
    return !(this.currentIndex + this.slotsToShow < this.cardbrowse.length);
  }

  get isPreviousButtonDisabled() {
    return !(this.currentIndex - this.slotsToShow >= 0);
  }

  get isFirstButtonDisabled() {
    return !(this.currentIndex - this.slotsToShow == 0);
  }

  get isLastButtonDisabled() {
    return !(this.currentIndex - this.slotsToShow == this.cardbrowse.length);
  }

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
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Assentify',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Assentify',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    {
      icon:'assets/images/svg-icons/browsecompanies.svg',
      title: 'Assentify',
      description:'Nomad is located in Paris, France. Nomad has generates $728,000 in sales (USD).',
      buttons: [
        { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    
      ]
    },
    ]

    constructor(private router: Router) { }

    openCompanyProfile() {
      this.router.navigate([`${ApplicationRoutes.CompanyProfile}`]);
    }

    updateVisibleCardBrowse(direction: 'next' | 'previous' | 'first' | 'last'): void {
      if (direction === 'next') {
        this.handleNextButton();
      } else if (direction === 'previous') {
        this.handlePreviousButton();
      } else if (direction === 'first') {
        this.handleFirstsButton();
      } else {
        this.handleLastButton();
      }
    }
    
    handleNextButton() {
      if (this.currentIndex + this.slotsToShow < this.cardbrowse.length) {
        this.currentIndex += this.slotsToShow;
        this.isNextButtonDisabled;
      }
    }
    
    handlePreviousButton() {
      if (this.currentIndex - this.slotsToShow >= 0) {
        this.currentIndex -= this.slotsToShow;
        this.isPreviousButtonDisabled;
      }
    }
    
    handleLastButton() {
      if (this.currentIndex + this.slotsToShow == this.cardbrowse.length) {
        this.currentIndex += this.slotsToShow + this.cardbrowse.length;
        this.isLastButtonDisabled;
      }
    }
    
    handleFirstsButton() {
      if (this.currentIndex - this.slotsToShow !== 0) {
        this.currentIndex -= this.slotsToShow;
        this.isFirstButtonDisabled;
      }
    }

}

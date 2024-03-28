import { Component } from '@angular/core';
import { CardfeatureComponent } from '../cardfeature/cardfeature.component';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';


@Component({
  selector: 'app-featured-jobs',
  standalone: true,
  imports: [CardfeatureComponent],
  templateUrl: './featured-jobs.component.html',
  styleUrl: './featured-jobs.component.scss'
})
export class FeaturedJobsComponent {
  signup:boolean=true;

  cardfeature:{icon: string, title: string, location:string ,description:string,buttons:{text:string,bgcolor:string,color:string}[]}[] = [
    {
    icon:'assets/images/feature-logo-card/emailmar1.svg',
    title: 'Email Marketing',
    location:'Beirut . Lebanon',
    description:'Revolut is looking for Email Marketing to help team ma...',
    buttons: [
      { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
      { text: 'Design', bgcolor: '#E2F8F3',color:'#56CDAD'}
    ]
  },{
    icon:'assets/images/feature-logo-card/brandd.svg',
    title: 'Brand Designer',
    location:'Tyre . South Lebanon',
    description:'Dropbox is looking for Brand Designer to help the team t...',
    buttons: [
      { text: 'Design', bgcolor: '#E2F8F3',color:'#56CDAD'},
       { text: 'Business', bgcolor: '#EAE9F9',color:'#4640DE'}
    ]
  },
  {
    icon:'assets/images/feature-logo-card/emailmar2.svg',
    title: 'Designer UX',
    location:'Nbatieh . South Lebanon',
    description:'Pitch is looking for Customer Manager to join designing t...',
    buttons: [
      { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'}
    ]
  },
  {
    icon:'assets/images/feature-logo-card/visdes.svg',
    title: 'Visual Designer',
    location:'Beirut . Lebanon',
    description:'Blinkist is looking for Visual Designer to help team desi...',
    buttons: [
      { text: 'Design', bgcolor: '#E2F8F3',color:'#56CDAD'}
    ]
  },
  {
    icon:'assets/images/feature-logo-card/pd.svg',
    title: 'Product Designer',
    location:'Beirut . Lebanon',
    description:'ClassPass is looking for Product Designer to help us...',
    buttons: [
      { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
      { text: 'Design', bgcolor: '#E2F8F3',color:'#56CDAD'}
    ]
  },
  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Lead Designer',
    location:'Bekaa . Lebanon',
    description:'Canva is looking for Lead Engineer to help develop n...',
    buttons: [
      { text: 'Design', bgcolor: '#E2F8F3',color:'#56CDAD'},
      { text: 'Business', bgcolor: '#EAE9F9',color:'#4640DE'}
    ]
  },
  {
    icon:'assets/images/feature-logo-card/brandst.svg',
    title: 'Brand Strategist',
    location:'Ashrafeye . Lebanon',
    description:'GoDaddy is looking for Brand Strategist to join the team...',
    buttons: [
      { text: 'Marketing', bgcolor: 'rgb(254, 240, 207)',color:'#FFB836'},
    ]
  },
  {
    icon:'assets/images/feature-logo-card/twitter.svg',
    title: 'Data Analyst',
    location:'Remotely . US',
    description:'Twitter is looking for Data Analyst to help team desi...',
    buttons: [
      { text: 'Technology', bgcolor: '#FDD6D1',color:'#FF6550'},
    ]
  }
  ];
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





]

  constructor(private router: Router) { }

  navigateToSignUp(){
    this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.SignUp}`]);
  }
}

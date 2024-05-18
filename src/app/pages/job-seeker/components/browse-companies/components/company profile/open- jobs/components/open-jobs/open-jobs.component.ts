import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CardOpenJobsComponent } from '../card-open-jobs/card-open-jobs.component';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-open-jobs',
  templateUrl: './open-jobs.component.html',
  styleUrls: ['./open-jobs.component.scss'],
  standalone:true,
  imports:[CardOpenJobsComponent, NgClass]
})
export class OpenJobsComponent implements OnInit {

  currentIndex = 0;
  slotsToShow = 6;

  get isNextButtonDisabled() {
    return !(this.currentIndex + this.slotsToShow < this.cardopenjobs.length);
  }

  get isPreviousButtonDisabled() {
    return !(this.currentIndex - this.slotsToShow >= 0);
  }

  get isFirstButtonDisabled() {
    return !(this.currentIndex !== 0);
  }

  get isLastButtonDisabled() {
    return !(this.currentIndex != (Math.ceil(this.cardopenjobs.length / this.slotsToShow) - 1) * this.slotsToShow);
  }
  
  constructor(private cdr: ChangeDetectorRef,
    private router: Router
  ){}
  
  ngOnInit(): void {
  }


  cardopenjobs:{icon: string, title: string, location:string ,buttons:{text:string,bgcolor:string,color:string,border:string}[],}[] =[
    {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Social Media Assistant',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },

  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Social Media Assistant',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },

  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Social Media Assistant',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },

  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Social Media Assistant',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },

  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Social Media Assistant',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },

  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Social Media Assistant',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },
  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Graphic Designer',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },
  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Graphic Designer',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },
  {
    icon:'assets/images/feature-logo-card/canva.svg',
    title: 'Graphic Designer',
    location:'Beirut . Lebanon',
    buttons: [
      { text: 'Full Time', bgcolor: '#E2F8F3', color: '#56CDAD', border: '' },
      { text: 'Marketing', bgcolor: '', color: '#FFB836', border: '2px solid #FFB836' },
      { text: 'Design', bgcolor: '', color: '#4640DE', border: '2px solid #4640DE' },
    ]
  },

]


handleNextButton() {
  if (this.currentIndex + this.slotsToShow < this.cardopenjobs.length) {
    this.currentIndex += this.slotsToShow;
    this.cdr.detectChanges();
  }
}

handlePreviousButton() {
  if (this.currentIndex - this.slotsToShow >= 0) {
    this.currentIndex -= this.slotsToShow;
    this.cdr.detectChanges();
  }
}

handleLastButton() {
  this.currentIndex = (Math.ceil(this.cardopenjobs.length / this.slotsToShow) - 1) * this.slotsToShow;
  this.cdr.detectChanges();
}

handleFirstsButton() {
  if (this.currentIndex !== 0) {
      this.currentIndex = 0;
    this.cdr.detectChanges();
  }
}

openJobDescription() {
  this.router.navigate([`${ApplicationRoutes.JobDescription}`]);
}

}

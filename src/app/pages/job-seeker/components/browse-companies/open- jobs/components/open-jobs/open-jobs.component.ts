import { Component, OnInit } from '@angular/core';
import { CardOpenJobsComponent } from '../card-open-jobs/card-open-jobs.component';
import { NgClass } from '@angular/common';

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
    return !(this.currentIndex - this.slotsToShow == 0);
  }

  get isLastButtonDisabled() {
    return !(this.currentIndex - this.slotsToShow == this.cardopenjobs.length);
  }
  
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

updateVisibleCardOpenJobs(direction: 'next' | 'previous' | 'first' | 'last'): void {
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
  if (this.currentIndex + this.slotsToShow < this.cardopenjobs.length) {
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
  if (this.currentIndex + this.slotsToShow == this.cardopenjobs.length) {
    this.currentIndex += this.slotsToShow + this.cardopenjobs.length;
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

import { Component, OnInit } from '@angular/core';
import { CardOpenJobsComponent } from '../card-open-jobs/card-open-jobs.component';

@Component({
  selector: 'app-open-jobs',
  templateUrl: './open-jobs.component.html',
  styleUrls: ['./open-jobs.component.scss'],
  standalone:true,
  imports:[CardOpenJobsComponent]
})
export class OpenJobsComponent implements OnInit {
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

  







]








}

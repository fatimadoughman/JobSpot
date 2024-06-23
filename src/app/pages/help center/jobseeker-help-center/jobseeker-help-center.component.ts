import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-jobseeker-help-center',
  templateUrl: './jobseeker-help-center.component.html',
  styleUrls: ['./jobseeker-help-center.component.scss'],
  standalone: true,
  imports: []
})
export class JobseekerHelpCenterComponent implements OnInit {

  boxes: { icon: string; title: string; desc: string; }[] = [
    {
      icon: 'person',
      title: 'Management',
      desc: 'Effortlessly manage and customize personal and professional details, update skills and preferences, and control profile visibility through secure login-based profiles.'
    },
    {
      icon: 'description',
      title: 'Resume',
      desc: 'Build resumes seamlessly using an intuitive menu, upload work samples, and showcase projects or certifications to enhance your profile visibility'
    },
    {
      icon: 'chat',
      title: 'Messaging',
      desc: 'Communicate directly with companies, inquire about job opportunities, track application progress, and schedule interviews seamlessly within the platform.'
    },
    {
      icon: 'notifications',
      title: 'Notifications',
      desc: 'Receive personalized alerts for new job postings, updates on job fairs, and notifications matching your skills or preferred companies of interest.'
    },
    {
      icon: 'search',
      title: 'Search',
      desc: 'Access a wide array of job listings, conduct detailed company research, and gain insights through user-friendly search functions and company profiles.'
    },
    {
      icon: 'construction',
      title: 'Skills',
      desc: 'Showcase and assess skill proficiency, gain insights into potential employers, access career resources, tips, and guides to improve job search strategies and career development.'
    },
  ];

  constructor() { }

  ngOnInit() {
  }


}

import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-company-help-center',
  templateUrl: './company-help-center.component.html',
  styleUrls: ['./company-help-center.component.scss'],
  standalone: true,
  imports: []
})
export class CompanyHelpCenterComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  boxes: { icon: string; title: string; desc: string; }[] = [
    {
      icon: 'business',
      title: 'Profile',
      desc: 'Maintain and update company details, job postings, and showcase company culture through secure login-based profiles.'
    },
    {
      icon: 'work',
      title: 'Postings',
      desc: 'Easily create, customize, and manage job listings, track applications, and receive notifications when matching candidates apply.'
    },
    {
      icon: 'chat',
      title: 'Messaging',
      desc: 'Communicate directly with job seekers, schedule interviews, and provide feedback seamlessly through the platform.'
    },
    {
      icon: 'search',
      title: 'Search',
      desc: 'Access a diverse pool of candidates, utilize advanced search functionalities, and evaluate candidate skills and qualifications.'
    },
    {
      icon: 'analytics',
      title: 'Analytics',
      desc: 'Track recruitment performance with data insights, promote diversity, and optimize hiring strategies using built-in tools.'
    },
    {
      icon: 'branding_watermark',
      title: 'Branding',
      desc: 'Enhance employer branding, participate in career fairs, and utilize resources to attract top talent and showcase company values.'
    }
  ];


}

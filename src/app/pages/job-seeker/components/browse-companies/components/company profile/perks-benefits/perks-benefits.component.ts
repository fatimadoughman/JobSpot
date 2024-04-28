import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-perks-benefits',
  templateUrl: './perks-benefits.component.html',
  styleUrls: ['./perks-benefits.component.scss'],
  standalone:true,
})
export class PerksBenefitsComponent implements OnInit {
ngOnInit(): void {;
  }


  perks:{icon: string, title: string, description:string } []=[

    {
      icon: "assets/images/svg-icons/fullhealth.svg",
      title: "Full Healthcare",
      description: "We believe in thriving communities and that starts with our team being happy and healthy."
    },
    {
      icon: "assets/images/svg-icons/teamsummits.svg",
      title: "Team Summits",
      description: "Every 6 months we have a full team summit where we have fun, reflect, and plan for the upcoming quarter."
    },
    {
      icon: "assets/images/svg-icons/commuterbenefits.svg",
      title: "Commuter Benefits",
      description: "We believe in thriving communities and that starts with our team being happy and healthy."
    },
    {
      icon: "assets/images/svg-icons/performance.svg",
      title: "Performance Bonus",
      description: "We believe in thriving communities and that starts with our team being happy and healthy."
    },
    {
      icon: "assets/images/svg-icons/performance.svg",
      title: "Others",
      description: "We believe in thriving communities and that starts with our team being happy and healthy."
    }
  ];




}

import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { OpenJobsComponent } from '../../../open- jobs/components/open-jobs/open-jobs.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { PerksBenefitsComponent } from '../perks-benefits/perks-benefits.component';

@Component({
  selector: 'app-company-profile',
  templateUrl: './company-profile.component.html',
  styleUrls: ['./company-profile.component.scss'],
  standalone:true,
  imports:[MatIconModule,OpenJobsComponent,FooterComponent,PerksBenefitsComponent]
})
export class CompanyProfileComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    const targetElement = document.getElementById('company-profile')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }

  onScroll(){
    const targetElement1 = document.getElementById('open-jobs')
      if (targetElement1) {
        targetElement1.scrollIntoView({ behavior: 'smooth' });
      }
  }

}

import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { OpenJobsComponent } from '../../../open- jobs/open-jobs/open-jobs.component';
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
  }

}

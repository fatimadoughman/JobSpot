import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { PerksBenefitsComponent } from '../perks-benefits/perks-benefits.component';
import { OpenJobsComponent } from '../open- jobs/components/open-jobs/open-jobs.component';
import { ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-company-profile',
  templateUrl: './company-profile.component.html',
  styleUrls: ['./company-profile.component.scss'],
  standalone:true,
  imports:[MatIconModule,OpenJobsComponent,FooterComponent,PerksBenefitsComponent]
})
export class CompanyProfileComponent implements OnInit {
  jobDescription: any;

  constructor(private route:ActivatedRoute) { }

  ngOnInit() {
    const targetElement = document.getElementById('company-profile')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
      this.route.paramMap.subscribe((params: ParamMap) => {
        const jobData = params.get('data');
        this.jobDescription = JSON.parse(jobData);
        console.log(this.jobDescription)
      });
  }

  onScroll(){
    const targetElement1 = document.getElementById('open-jobs')
      if (targetElement1) {
        targetElement1.scrollIntoView({ behavior: 'smooth' });
      }
  }

}

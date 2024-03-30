import { Component, OnInit } from '@angular/core';
import { CompanyOverviewComponent } from '../company-overview/company-overview.component';
import { ApplyToJobComponent } from '../apply-to-job/apply-to-job.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';



@Component({
  selector: 'app-job-description',
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.css'],
  standalone:true,
  imports:[CompanyOverviewComponent,ApplyToJobComponent,FooterComponent,MatDividerModule,MatIconModule],
})
export class JobDescriptionComponent implements OnInit {
  applybtn(){

  }
  constructor() { }

  ngOnInit() {
  }

}

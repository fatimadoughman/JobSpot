import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { MatDividerModule } from '@angular/material/divider';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';


@Component({
  selector: 'app-all-jobs',
  standalone: true,
  imports: [TableModule, ButtonModule, MatDividerModule],
  templateUrl: './all-jobs.component.html',
  styleUrl: './all-jobs.component.scss'
})
export class AllJobsComponent implements OnInit {

  tableData: any[] = [];
  totalCount: number;
  pageSize = 5;
  pageIndex: number;

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.tableData = [
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
      {
        jobTitle: 'Social Media Assistant',
        companyName: 'Canva',
        location: 'Paris, France'
      },
    ]
    this.totalCount = this.tableData.length;
  }

  onLazyLoad(event: any) {
    if (event.sortField) {
      this.pageIndex = event.first / event.rows;
      // this.billingManagementService.getActivity(this.invoiceId, this.pageIndex, this.pageSize, this.transactionsOrActivitiesFc.value);
    } else if (event.rows === this.pageSize) {
      this.pageIndex = event.first / event.rows;
      // this.billingManagementService.getActivity(this.invoiceId, this.pageIndex, this.pageSize, this.transactionsOrActivitiesFc.value);
    }
  }

  openJobDescription() {
    this.router.navigate([`${ApplicationRoutes.JobDescription}`]);
  }
}

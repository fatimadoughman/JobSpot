import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-card-open-jobs',
  templateUrl: './card-open-jobs.component.html',
  styleUrls: ['./card-open-jobs.component.scss'],
  standalone:true
})
export class CardOpenJobsComponent implements OnInit {

@Input() icon: string;
@Input() title: string;
@Input() location: string;
@Input() buttons:{text:string,bgcolor:string,color:string,border:string}[];
tableData: any[] = [];
@Input() filteredData: any[] = [];

  totalCount: number;
  constructor() { }
  ngOnInit(): void {

  }



  trackByJob( job: any): string {
    return job.jobTitle;
  }

}

import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-company-overview',
  templateUrl: './company-overview.component.html',
  standalone:true,
  styleUrls: ['./company-overview.component.css'],
  imports:[MatIconModule,MatDividerModule]
})
export class CompanyOverviewComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

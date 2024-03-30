import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-job-info',
  templateUrl: './job-info.component.html',
  standalone:true,
  imports:[MatIconModule,MatDividerModule],
  styleUrls: ['./job-info.component.css']
})
export class JobInfoComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

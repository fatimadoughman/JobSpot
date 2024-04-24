import { Component, OnInit } from '@angular/core';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-resumeone',
  templateUrl: './resumeone.component.html',
  styleUrls: ['./resumeone.component.scss'],
  standalone:true,
  imports:[MatDivider]
})
export class ResumeoneComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

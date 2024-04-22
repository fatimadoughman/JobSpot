import {  Component, OnInit } from '@angular/core';
import { ApplyToJobComponent } from '../apply-to-job/apply-to-job.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-job-description',
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.scss'],
  standalone:true,
  imports:[ApplyToJobComponent,FooterComponent,MatDividerModule,MatIconModule,DialogModule,ButtonModule],
})
export class JobDescriptionComponent implements OnInit {

  constructor() { }
  visible: boolean = false;
  applybtn(){

      this.visible = true;
  }

  ngOnInit(): void {
    const targetElement = document.getElementById('job-description')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }

  }




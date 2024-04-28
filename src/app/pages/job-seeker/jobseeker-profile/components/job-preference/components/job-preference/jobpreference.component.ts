import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { jobtypesComponent } from '../jobtypes/jobtypes.component';
import { jobtitlesComponent } from '../jobtitles/jobtitles.component';
import { MinpayComponent } from '../minpay/minpay.component';
import { scheduleComponent } from '../schedule/schedule.component';

@Component({
  selector: 'app-jobprefernce',
  templateUrl: './jobpreference.component.html',
  styleUrls: ['./jobpreference.component.scss'],
  standalone:true,
  imports:[MatDividerModule,DialogModule,ButtonModule,MatIcon,jobtypesComponent,jobtitlesComponent,MinpayComponent,scheduleComponent]
})
export class JobPreferenceComponent implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {
    const targetElement = document.getElementById('job-preferences')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }

  returntoprofile(){
    this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
  }

visible: boolean = false;

showDialog() {
    this.visible = true;
}


}



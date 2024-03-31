import {  Component, OnInit } from '@angular/core';
import { ApplyToJobComponent } from '../apply-to-job/apply-to-job.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { Router } from '@angular/router';



@Component({
  selector: 'app-job-description',
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.css'],
  standalone:true,
  imports:[ApplyToJobComponent,FooterComponent,MatDividerModule,MatIconModule],
})
export class JobDescriptionComponent implements OnInit {

  constructor(private router:Router) { }

  applybtn(){
    this.router.navigate([`${ApplicationRoutes.Login}`]);

  }

  ngOnInit() {
  }

}

import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-hide-job',
  templateUrl: './hide-job.component.html',
  styleUrls: ['./hide-job.component.scss'],
  standalone:true,
  imports:[MatIcon,MatDividerModule]
})
export class HideJobComponent implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {
  }


  returntoprofile(){
    this.router.navigate([`${ApplicationRoutes.JobseekerProfile}`]);
  }


}

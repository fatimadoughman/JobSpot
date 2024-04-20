import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';



@Component({
  selector: 'app-employee-profile',
  templateUrl: './employee-profile.component.html',
  styleUrls: ['./employee-profile.component.scss'],
  standalone:true,
 imports:[MatDividerModule,MatIcon]
})
export class EmployeeProfileComponent implements OnInit {


cardimprove:{title:string,desc:string,path:string}[]=[{

  title:"Qualifications",
  desc: "Tune the qualifications we'll use to match you to jobs.",
    path: ApplicationRoutes.Qualification,
},
{
  title:"Job preferences",
  desc: "Save specific details like minimum desired pay and schedule.",
  path: ApplicationRoutes.JobPreference,
},
{
title:"Hide jobs with these details",
desc: "Manage the qualifications or preferences used to hide jobs from your search.",
path: ApplicationRoutes.Qualification,
},
{
   title:"Ready to work",
desc: "Let employers know that you're available to start working as soon as possible.",
path: ApplicationRoutes.Qualification,}]


editinfo(){
  this.router.navigate([`${ApplicationRoutes.EmployeeEditProfile}`]);
}

  constructor(private router:Router) { }

  ngOnInit() {
  }

  gotoPath(path: string) {
    this.router.navigate([path]);
  }
}



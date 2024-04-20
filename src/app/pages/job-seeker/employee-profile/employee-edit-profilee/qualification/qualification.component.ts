import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-qualification',
  templateUrl: './qualification.component.html',
  styleUrls: ['./qualification.component.scss'],
  standalone:true,
  imports:[MatIcon,MatDividerModule]
})
export class QualificationComponent implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {
  }
  returntoprofile(){
    this.router.navigate([`${ApplicationRoutes.EmployeeProfile}`]);
  }

cardquali:{title:string,desc:string}[]=[{
  title:"Education",
  desc: "High school diploma or GED",

},]
}

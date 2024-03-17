import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports:[MatTabsModule]
})
export class LoginComponent implements OnInit {
jobSeekerForm: any;

  constructor(private router: Router) { }

  ngOnInit() {
  }
  signupagain(){
    this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.SignUp}`]);
  }
companylogin(){

}
jobseekerlogin(){

}
}

import { Component, OnInit, } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatTabsModule} from '@angular/material/tabs';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  standalone: true,
  imports:[MatTabsModule,FormsModule]

})
export class SignUpComponent implements OnInit {
      fullName:String;
      email: string;
      password: string;
      isJobSeeker:boolean=true;


  constructor(private router: Router) { }

  ngOnInit() {
  }


      isValidFullName(): boolean {
          return this.fullName && this.fullName.length >= 3;
      }

      isValidEmail(): boolean {
          return this.email && this.email.includes('@');
      }

      isValidPassword(): boolean {
          return this.password && this.password.length > 0;
      }
      loginagain(){
        this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.Login}`]);
      }


jobseekercontinue(){

}

companylogin(){

}




  }




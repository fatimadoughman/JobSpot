import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
@Component({
  selector: 'app-start-posting',
  standalone: true,
  imports: [],
  templateUrl: './start-posting.component.html',
  styleUrl: './start-posting.component.scss'
})
export class StartPostingComponent {
  constructor(private router:Router){

  }
  SignUpForFree(){
    this.router.navigate([`${ApplicationRoutes.Auth}/${ApplicationRoutes.SignUp}`]);
}
}

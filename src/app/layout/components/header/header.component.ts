import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, RouterModule]
})
export class HeaderComponent {

  constructor(private router: Router) { }

  Login(){
    this.router.navigate([`${ApplicationRoutes.Login}`]);
  }

  signUp(){
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }
}

import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { MatIconModule } from '@angular/material/icon';
import {MatTabsModule} from '@angular/material/tabs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule, MatIconModule,MatTabsModule,RouterModule]
})
export class HeaderComponent {
 auth:boolean=true;

  constructor(private router: Router) { }

  Login(){
    this.router.navigate([`${ApplicationRoutes.Login}`]);
  }

  signUp(){
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }

  onTabChange(event: any){
    const activeTabIndex = event.index;
    if (activeTabIndex) {
      this.router.navigate([`${ApplicationRoutes.BrowseCompanies}`]);
    } else {
      this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
    }
  }

}

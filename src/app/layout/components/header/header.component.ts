import { Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import {MatTabsModule} from '@angular/material/tabs';
import { UserRoleService } from '@root/authentication/services/user-role.service';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';
import {MatMenuModule} from '@angular/material/menu';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule,MatTabsModule,RouterModule, MatMenuModule]
})
export class HeaderComponent implements OnInit {
 auth:boolean=true;
 userRole$: Observable<string>;
 title: string;
 icon: string;

  constructor(private router: Router,
    private userRoleService: UserRoleService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.userRole$ = this.userRoleService.getUserRole();
    this.userRole$ = 'Job Seeker' as any;
    if (this.userRole$ == 'Job Seeker' as any) {
      this.title = 'Resume'
      this.icon = 'pi-compass'
    } else {
      this.title = 'Job Posting'
      this.icon = 'pi-briefcase'
    }
  }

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
  gotosettings(){
    this.router.navigate([`${ApplicationRoutes.Settings}`])
  }

  openResumeDialog() {
    this.dialog.open(ResumeComponent, {
      width: '600px',
      height:'250px',
      data: {}
    });
  }

  openSettings() {
    this.router.navigate([`${ApplicationRoutes.Settings}`]);
  }

  openHelpCenter() {
    this.router.navigate([`${ApplicationRoutes.HelpCenter}`]);
  }


  openResumeDialog() {
    this.dialog.open(ResumeComponent, {
      width: '600px',
      height:'250px',
      data: {}
    });
  }

  openSettings() {
    this.router.navigate([`${ApplicationRoutes.Settings}`]);
  }

  openHelpCenter() {
    this.router.navigate([`${ApplicationRoutes.HelpCenter}`]);
  }


  tohelp(){
    this.router.navigate([`${ApplicationRoutes.HelpCenter}`]);
  }
}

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
import { AuthService } from '@root/authentication/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule,MatTabsModule,RouterModule, MatMenuModule]
})
export class HeaderComponent implements OnInit {
 auth:boolean=false;
 userRole$: Observable<string>;
 title: string;
 icon: string;
 firstLabel: string;
 secondLabel: string;

  constructor(private router: Router,
    private userRoleService: UserRoleService,
    private dialog: MatDialog,
    private authService: AuthService
  ) { }
userRole:string=''
  ngOnInit(): void {
    this.userRole$ = this.userRoleService.getUserRole();
    this.userRole$ = 'Job Seekers' as any;
    if (this.userRole$ == 'Job Seekersb' as any) {
      this.title = 'Resume'
      this.icon = 'pi-compass'
      this.firstLabel = 'Find Jobs'
      this.secondLabel = 'Browse Companies'
    } else {
      this.title = 'Job Posting'
      this.icon = 'pi-briefcase'
      this.firstLabel = 'Jobs'
      this.secondLabel = 'Candidates'
    }
    this.authService.authStatusChanged$.subscribe((authenticated: boolean) => {
      this.auth = authenticated;
    });

  
  };


  Login(){
    this.router.navigate([`${ApplicationRoutes.Login}`]);
  }

  signUp(){
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }

  onTabChange(event: any){
    const activeTabIndex = event.index;
    if (activeTabIndex) {
      if(this.secondLabel == 'Browse Companies') {
        this.router.navigate([`${ApplicationRoutes.BrowseCompanies}`]);
      } else {
        this.router.navigate([`${ApplicationRoutes.Candidates}`]);
      }
    } else {
      if(this.firstLabel == 'Find Jobs') {
        this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
      } else {
        this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
      }
    }
  }

  openJobSeekerProfile() {
    this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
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

  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
  }

  openEmployerProfile() {
    this.router.navigate([`${ApplicationRoutes.EmployerProfile}`]);
  }

}

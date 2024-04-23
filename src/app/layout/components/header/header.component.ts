import { Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import {MatTabsModule} from '@angular/material/tabs';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { UserRoleService } from '@root/authentication/services/user-role.service';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule,MatTabsModule,RouterModule, MenuModule, OverlayPanelModule,]
})
export class HeaderComponent implements OnInit {
 auth:boolean=true;
 userRole$: Observable<string>;
 items: MenuItem[]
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

    this.items = [
      {
          label: '',
          items: [
              {
                  label: 'Profile',
                  icon: 'pi pi-user',
                  command: () => {
                      // this.update();
                  }
              },
              {
                  label: this.title,
                  icon: `pi ${this.icon}`,
                  command: () => {
                    this.openResumeDialog();
                  }
              },
              {
                  label: 'Settings',
                  icon: 'pi pi-cog',
                  command: () => {
                      this.gotosettings();
                  }
              },
              {
                  label: 'Help Center',
                  icon: 'pi pi-question-circle',
                  command: () => {
                      // this.delete();
                  }
              },
              {
                  label: 'Sign out',
                  icon: 'pi pi-sign-out',
                  command: () => {
                      // this.delete();
                  }
              },
          ]
      }
  ];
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

  openResumeDialog(): void {
    this.dialog.open(ResumeComponent, {
      width: '700px',
      height:'250px',
      data: {}
    });
  }


}

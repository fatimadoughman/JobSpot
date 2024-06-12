import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { MatTabsModule } from '@angular/material/tabs';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '@root/authentication/services/auth.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { NotificationService } from './Notification.service';
import { MatDividerModule } from '@angular/material/divider';



@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule, MatTabsModule, RouterModule, MatMenuModule,MatDividerModule]
})
export class HeaderComponent extends BaseComponent implements OnInit {
  auth: boolean = false;
  notificationjob:boolean=false
  userRole$: Observable<string>;
  title: string;
  icon: string;
  firstLabel: string;
  secondLabel: string;
  goto: string;
  unreadCount: number;
  notification: any;
  notif:any
  notifications: any[] = [];
  nn: Promise<void>;
  role: string;

  constructor(private router: Router,
    // private userRoleService: UserRoleService,
    private dialog: MatDialog,
    private authService: AuthService,
    private cdr :ChangeDetectorRef,
    public authservice:AuthService,
    private notificationService: NotificationService
  ) { super() }


  ngOnInit(): void {

  this.nn= this.notificationService.getAllPostedusers('Notifications')

   .then((notifications: any[]) => {
     this.notifications = notifications; 
   })
   .catch(error => {
     console.error('Error retrieving notifications:', error);
   });  console.log(this.nn),
    this.notificationService.unreadCount$.subscribe(count => {
      this.unreadCount = count;
    });
     this.authService.checkAuthOnInit()
     localStorage.getItem('authtoken')
     const role= localStorage.getItem('userRole')
      this.title = role === 'Job Seeker' ? 'Resume' : 'Job Posting';
      this.icon = role === 'Job Seeker' ? 'pi-compass' : 'pi-briefcase';
      this.firstLabel = role === 'Job Seeker' ? 'Find Jobs' : 'Jobs';
      this.secondLabel = role === 'Job Seeker' ? 'Browse Companies' : 'Candidates';
      this.goto = role === 'Job Seeker' ? 'Find Jobs' : 'Jobs';
    this.cdr.detectChanges();
    this.authService.authStatusChanged$.subscribe((authenticated: boolean) => {
      this.auth = authenticated;
      this.cdr.detectChanges();
      if (role) {
        this.role = role;
        console.log(role)
      }

    });
  };





  resetUnreadCount() {
    this.notificationService.resetUnreadCount();
  }

  isOnLoginComponent():boolean{
    return this.router.url === '/find-jobs';

  }

   NavigateTo(){
    if(this.goto=='Jobs')
      { this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);}
    else{
      this.router.navigate([`${ApplicationRoutes.FindJobs}`]);
    }
  }

  Login() {
    this.router.navigate([`${ApplicationRoutes.Login}`]);
  }

  signUp() {
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }

  onTabChange(event: any) {
    const activeTabIndex = event.index;
    if (activeTabIndex) {
      if (this.secondLabel === 'Browse Companies') {
        this.router.navigate([`${ApplicationRoutes.BrowseCompanies}`]);
      } else {
        this.router.navigate([`${ApplicationRoutes.Candidates}`]);
      }
    } else {
      if (this.firstLabel === 'Find Jobs') {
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
      height: '250px',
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

  Onsignout() {
    this.authService.signOut();
  }
  formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
}



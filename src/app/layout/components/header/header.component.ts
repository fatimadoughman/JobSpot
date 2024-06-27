import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialog } from '@angular/material/dialog';
import { ResumeComponent } from '@root/pages/job-seeker/components/resume/resume.component';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '@root/authentication/services/auth.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MatDividerModule } from '@angular/material/divider';
import { NotificationjobService } from './NotificationJob.service';
import { Observable } from 'rxjs';
import { NotificationCompService } from './NotificationComp.service';
import { collection, getFirestore, limit, onSnapshot, orderBy, query,  where } from 'firebase/firestore';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [MatToolbarModule, MatTabsModule, RouterModule, MatMenuModule, MatDividerModule]
})
export class HeaderComponent extends BaseComponent implements OnInit {
  auth: boolean = false;
  notificationjob: boolean = false;
  userRole$: Observable<string>;
  title: string;
  icon: string;
  firstLabel: string;
  secondLabel: string;
  goto: string;
  unreadCount: number;
  notification: any;
  notif: any;
  notifications: any[] = [];
  nn: Promise<void>;
  role: string;
  totalUnreadMessageCount: number;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
    public authservice: AuthService,
    private notificationjobservice: NotificationjobService,
    private notificationCompservice:NotificationCompService
  ) {
    super();
  }
   unreadmess=localStorage.getItem('messageCoun')

  async ngOnInit(): Promise<void> {


    this.authService.checkAuthOnInit();
    const role = localStorage.getItem('userRole');
    this.title = role === 'Job Seeker' ? 'Resume' : 'Job Posting';
    this.icon = role === 'Job Seeker' ? 'pi-compass' : 'pi-briefcase';
    this.firstLabel = role === 'Job Seeker' ? 'Find Jobs' : 'Jobs';
    this.secondLabel = role === 'Job Seeker' ? 'Browse Companies' : 'Candidates';
    this.goto = role === 'Job Seeker' ? 'Find Jobs' : 'Jobs';

    this.authService.authStatusChanged$.subscribe((authenticated: boolean) => {
      this.auth = authenticated;
      this.cdr.detectChanges();
      if (role) {
        this.role = role;
        console.log(role);
      }
    });
    if(role=='Job Seeker'){
    this.notificationjobservice.notifications$.subscribe((notifications) => {
     this.notifications = notifications;
     this.cdr.detectChanges();
   });

   this.notificationjobservice.unreadCount$.subscribe((count) => {
     this.unreadCount = count;
     this.cdr.detectChanges();
   });
    } else{
      this.notificationCompservice.notifications$.subscribe((notifications) => {
        this.notifications = notifications;
        this.cdr.detectChanges();
      });

      this.notificationCompservice.unreadCount$.subscribe((count) => {
        this.unreadCount = count;
        this.cdr.detectChanges();
      });
    }
    this.getTotalUnreadMessageCount()
  }



    // // const message = await this.getMessageCountForUser();
    // localStorage.setItem('messageCoun', message.toString());
    // this.unreadmess = message.toString();}


  resetUnreadCount() {
    this.notificationjobservice.resetUnreadCount();
  }
  async gotomessages()
  {
    this.router.navigate([`${ApplicationRoutes.chat}`]);
  }



  resetUnreadCountcomp() {
    this.notificationCompservice.resetUnreadCount();
  }

  isOnLoginComponent(): boolean {
    return this.router.url === '/find-jobs';
  }

  async getTotalUnreadMessageCount() {
    try {
      const db = getFirestore();
      const currentUserId = localStorage.getItem('userId');

      if (!currentUserId) {
        console.error('No current user ID found in localStorage');
        return;
      }
      const messagesQuery = query(
        collection(db, 'Messages'),
        where('read', '==', false),
        where('receiverId', '==', currentUserId),
        orderBy('createdAt', 'asc'),
        limit(1)
      );
   console.log(messagesQuery)
      onSnapshot(messagesQuery, (querySnapshot) => {
        this.totalUnreadMessageCount = querySnapshot.size;
      });
    } catch (error) {
      console.error('Error retrieving total unread message count:', error);
    }
  }

  NavigateTo() {
    if (this.goto === 'Jobs') {
      this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);
    } else {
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
    if(this.role == 'Job Seeker') {
      this.router.navigate([`${ApplicationRoutes.JobseekerHelpCenter}`]);
    } else {
      this.router.navigate([`${ApplicationRoutes.CompanyHelpCenter}`]);
    }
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

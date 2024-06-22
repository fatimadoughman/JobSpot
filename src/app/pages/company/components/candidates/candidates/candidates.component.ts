import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { Candidates } from '../models/candidates.model';
import { FormGroup, FormArray, ReactiveFormsModule, FormsModule, FormControl, FormBuilder } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
import { CandidatesFormGroupService } from '../form-groups/candidates-form-group.service';
import { PostedJobsFormGroupService } from '../../posted-jobs/form-groups/posted-jobs-form-group.service';
import { DropdownModule } from 'primeng/dropdown';
import { MatMenuModule } from '@angular/material/menu';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';
import {  doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
// import { MatDialog } from '@angular/material/dialog';
// import { DocumentViewerComponent } from '@root/shared/components/document-viewer/document-viewer.component';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.scss'],
  standalone: true,
  imports: [TableModule, ReactiveFormsModule, SelectButtonModule, DropdownModule, MatMenuModule,FormsModule,
    AsyncPipe, MatProgressSpinnerModule
  ]
})
export class CandidatesComponent implements OnInit {
  fg: FormGroup;
  interestedControl: FormControl = new FormControl();
  jobTitles: { name: string }[] = [];
  interestedOptions: any[] = [
    { icon: 'pi pi-check', value: 'accepted' },
    { icon: 'pi pi-question', value: 'pending' },
    { icon: 'pi pi-times', value: 'refused' }
  ];
  selectedCandidateInterested: string = '';
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;
  selectedJobTitle: string = '';
  previousSelectedJobTitle: string = '';
  isSpinning$: Observable<boolean>;
  tableColumns: {
    displayName: string;
    key: string;
  }[] = [
    {
      displayName: 'Job Title',
      key: 'jobtitle',
    },
    {
      displayName: 'Name',
      key: 'fullname',
    }, {
      displayName: 'Email',
      key: 'email',
    }, {
      displayName: 'Phone Number',
      key: 'phonenb',
    }, {
      displayName: 'Recent experience',
      key: 'prevjob',
    },
  ];
  tableData: Candidates[] = [];

  constructor(
    private cdr: ChangeDetectorRef,
    private candidatesFormGroupService: CandidatesFormGroupService,
    private postedJobService: PostedJobsFormGroupService,
    private spinnerService: SpinnerService,
    private fb:FormBuilder,
    // private dialog: MatDialog,

  ) { }

  candidatesForm: FormGroup;

  onInterestedChange(event: any, userId: string, email: string, jobTitle: string) {
    console.log('Selected Candidate\'s Interest:', event.value);
    this.interestedControl.setValue(event.value);
    if (event.value === 'accepted') {
      this.createNotification(userId, email, jobTitle, 'accepted');
    } else if (event.value === 'pending') {
      this.createNotification(userId, email, jobTitle, 'pending');
    } else {
      // Handle other values of event.value if needed
      this.createNotification(userId, email, jobTitle, 'rejected');
    }
  }



 formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12;
  hours = hours ? hours : 12; // Handle midnight (0 hours)
  const formattedTime = `${hours}:${minutes} ${ampm}`;
  return `${month}/${day}/${year} ${formattedTime}`;
}
 currentDate = new Date();
 formattedDateTime = this.formatDate(this.currentDate);

 async createNotification(userId: string, email: string, jobTitle: string, notificationType: string) {
  const db = getFirestore();
  const storage = getStorage();
  const notificationId = `${email}_${notificationType}`;

  try {
    const userDocRef = doc(db, 'Users', localStorage.getItem('docid'));
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
      const userData = userDocSnap.data();
      const logoRefPath = userData?.profileUrl;

      if (logoRefPath) {
        const logoRef = ref(storage, logoRefPath);
        const profileUrl = await getDownloadURL(logoRef);

        let message = '';

        if (notificationType === 'accepted') {
          message = `Your application for the job "${jobTitle}" has been accepted.`;
        } else if (notificationType === 'pending') {
          message = `Your application for the job "${jobTitle}" is pending review.`;
        } else {
          message = `Your application for the job "${jobTitle}" has been rejected`;
        }

        const notificationData = {
          message: message,
          createdAt: this.formattedDateTime,
          email: email,
          read: false,
          jobtitle: jobTitle,
          uid: userId,
          notiID: notificationId,
          userprofileUrl: profileUrl,
          role: "jobseeker",
          companyname: userData.question?.aboutcompany?.companyName
        };

        const notificationRef = doc(db, 'NotificationsJob', notificationId);
        await setDoc(notificationRef, notificationData);

      } else {
        console.error('Logo reference path is undefined:', userData);
      }
    } else {
      console.error('User document not found:', email);
    }
  } catch (error) {
    console.error('Error creating notification:', error);
  }
}




  ngOnInit() {    this.fg = this.fb.group({
    interested: this.interestedControl
  });

    this.spinnerService.startSpinner();
    this.loadCandidatesData();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.postedJobService.getAllPostedaccounts()
    this.postedJobService.getAllPostedJobsFromFirestore('postingjob')
      .then((postedJobs: any[]) => {
        this.jobTitles = postedJobs.map(job => ({ name: job.jobtitle }));
        this.loadCandidatesData();
        this.cdr.detectChanges();
        this.spinnerService.stopSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
      }).catch(error => {
        console.error('Error fetching job titles:', error);
      });
  }

  onJobTitleChange(event: any) {
    this.selectedJobTitle = event.value.name;
    this.filterCandidatesByJobTitle();
  }
  filterCandidatesByJobTitle() {
    if (this.selectedJobTitle !== '') {
      const filteredCandidates = this.tableData.filter(candidate => candidate.jobtitle === this.selectedJobTitle);
      this.totalCount = filteredCandidates.length;
      if (this.selectedJobTitle !== this.previousSelectedJobTitle) {
        const filteredCandidates = this.tableData.filter(candidate => candidate.jobtitle === this.selectedJobTitle);
        this.totalCount = filteredCandidates.length;
        this.tableData = filteredCandidates;
      } else {this.loadCandidatesData();
        this.postedJobService.getAllPostedJobsFromFirestore('postingjob')
        .then((postedJobs: any[]) => {
          this.jobTitles = postedJobs.map(job => ({ name: job.jobtitle }));

          this.cdr.detectChanges();
        })
        return;
      }

    } else {

      if (!this.isFilteredData()) {
        this.loadCandidatesData();
      }
    }
    this.previousSelectedJobTitle = this.selectedJobTitle;
  }


  isFilteredData(): boolean {
    return this.tableData.length !== this.totalCount;
  }

  loadCandidatesData() {
    this.postedJobService.getAllPostedaccounts()
      .then((candidatesData: Candidates[]) => {
        this.tableData = candidatesData;
        console.log('Initial Candidates Data:', this.tableData);
        this.initializeForm(candidatesData);
        this.totalCount = this.tableData.length;
        this.cdr.detectChanges();
      }).catch(error => {
        console.error('Error fetching candidates data:', error);
      });
  }

  initializeForm(candidates: Candidates[]) {
    this.candidatesForm = this.candidatesFormGroupService.createCandidatesForm(candidates);
    console.log('Form initialized with candidates:', this.candidatesForm.value);
  }

  getInterestedFg(index: number) {
    return (this.candidatesForm.get('candidates') as FormArray).controls[index] as FormGroup;
  }

  displayFile(CVUrl: string) {
    window.open(CVUrl, '_blank');
    // this.dialog.open(DocumentViewerComponent, {
    //   data: CVUrl,
    //   width: '100%',
    //   height: '100dvh',
    //   hasBackdrop: true,
    //   disableClose: true
    // });
  }
}

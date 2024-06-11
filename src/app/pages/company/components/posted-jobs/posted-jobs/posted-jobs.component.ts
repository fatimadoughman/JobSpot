import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { PostedJobs } from '../models/posted-jobs.model';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { DropdownModule } from 'primeng/dropdown';
import { FormGroup, FormBuilder, FormArray, ReactiveFormsModule, FormControl } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
// import { PostedJobsParentFormGroupService } from '../form-groups/posted-jobs-parent-form-group.service';
// import { FormArrayService } from '@root/shared/services/form-array.service';
import { PostedJobsFormGroupService } from '../form-groups/posted-jobs-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-posted-jobs',
  templateUrl: './posted-jobs.component.html',
  styleUrls: ['./posted-jobs.component.scss'],
  standalone: true,
  imports: [TableModule, DropdownModule, ReactiveFormsModule, SelectButtonModule, AsyncPipe, MatProgressSpinnerModule]
})
export class PostedJobsComponent implements OnInit {
  expandedRowIndex: number = -1;
  statusOptions: { name: string }[] = [
    { name: 'opened' },
    { name: 'paused' },
    { name: 'closed' },
  ];
  stateOptions: any[] = [
    { label: 'Open and Paused', value: 'Open and Paused' },
    { label: 'Closed', value: 'Closed' }
  ];
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;
  tableColumns: { displayName: string; key: string; }[] = [
    { displayName: 'Job Title', key: 'jobtitle' },
    { displayName: 'Job Type', key: 'jobType' },
    { displayName: 'Candidates', key: 'applyJobCount' },
    { displayName: 'Expiry Date', key: 'periodofexp' },
];
isSpinning$: Observable<boolean>;



  tableData: PostedJobs[] = [];
  postedJobsForm: FormGroup;

  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router,
    private fb: FormBuilder,
    // private postedJobsParentFormGroupService: PostedJobsParentFormGroupService,
    // private formArrayService: FormArrayService,
    private postedJobsFormGroupService: PostedJobsFormGroupService,
    private spinnerService: SpinnerService
  ) {
    this.postedJobsForm = this.fb.group({
      filterTable: new FormControl('Open and Paused'),
      postedJobs: this.fb.array([]) // Initialize the form array
    });
  }

  get fg(): FormGroup {
    return this.postedJobsForm;
  }

  get items(): FormArray {
    return this.postedJobsForm.get('postedJobs') as FormArray;
  }

  ngOnInit() {
    this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
    this.postedJobsFormGroupService.updateUsersWithApplyJobCounts()
    this.postedJobsFormGroupService.getAllPostedJobsFromFirestore('postingjob')
        .then((data: PostedJobs[]) => {
            this.tableData = data;
            this.initializeForm(data);
            this.totalCount = this.tableData.length;
            this.cdr.detectChanges();
        })
        .catch((error: any) => {
            console.error('Error fetching posted jobs data:', error);
        });
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
}

initializeForm(jobs: PostedJobs[]) {
  const jobsArray = this.items;
  jobs.forEach(job => {
      jobsArray.push(this.createJobFormGroup(job));
  });
  console.log('Form initialized with jobs:', this.postedJobsForm.value);
}

createJobFormGroup(job:PostedJobs): FormGroup {
  const group = this.fb.group({
      
      jobtitle: [job.jobtitle],
      companyname: [job.companyname],
      country: [job.country],
      language: [job.language],
      applyJobCount:[job.applyJobCount],
      nbofposition: [job.nbofposition],
      userId: [job.userId],
      postingid: [job.postingid],
      compensation: this.fb.group({
          max: [job.compansation?.max],
          min: [job.compansation?.min],
          rate: this.fb.group({
              value: [job.compansation?.rate?.value],
          }),
          single: [job.compansation?.single],
          typeofpay: this.fb.group({
              name: [job.compansation?.typeofpay?.name],
              value: [job.compansation?.typeofpay?.value],
          }),
      }),
      describe: this.fb.group({
          jobdesc: [job.describe?.jobdesc],
          rolelocation: [job.describe?.rolelocation],
          skills: [job.describe?.skills],
      }),
      include:
      this.fb.group({
          // responsibilities: [job.include?.responsibilities],
          time: [job.include?.time],

      }),
      periodofexp: this.fb.group({
          name: [job.periodofexp?.name],
      }),
      schedule: this.fb.group({
          name: [job.schedule?.name],
      }),
  });
  console.log('Created form group for job:', group.value);
  return group;
}


  getStatusFg(index: number): FormGroup {
    return this.items.at(index) as FormGroup;
  }

  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
  }

  expandRow(index: number) {
    this.expandedRowIndex = this.expandedRowIndex === index ? -1 : index;
}

}

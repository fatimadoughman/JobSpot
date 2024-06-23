import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { PostedJobs } from '../models/posted-jobs.model';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { DropdownModule } from 'primeng/dropdown';
import { FormGroup, FormBuilder, FormArray, ReactiveFormsModule, FormControl, FormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
import { PostedJobsFormGroupService } from '../form-groups/posted-jobs-form-group.service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-posted-jobs',
  templateUrl: './posted-jobs.component.html',
  styleUrls: ['./posted-jobs.component.scss'],
  standalone: true,
  imports: [TableModule, DropdownModule, ReactiveFormsModule, SelectButtonModule, FormsModule, CommonModule, ReactiveFormsModule,
    AsyncPipe, MatProgressSpinnerModule
  ]
})
export class PostedJobsComponent implements OnInit {
  expandedRowIndex: number = -1;
  statusOptions: { name: string, value: string }[] = [
    { name: 'opened', value: 'opened' },
    { name: 'paused', value: 'paused' },
    { name: 'closed', value: 'closed' },
  ];
  stateOptions: any[] = [
    { label: 'Open and Paused', value: 'Open and Paused' },
    { label: 'Closed', value: 'Closed' }
  ];
  totalCount: number = 0;
  pageSize = 5;
  pageIndex = 0;
  tableColumns: { displayName: string; key: string; }[] = [
    { displayName: 'Job Title', key: 'jobtitle' },
    { displayName: 'Job Type', key: 'jobType' },
    { displayName: 'Candidates', key: 'applyJobCount' },
    { displayName: 'Schedule', key: 'schedule' },
    { displayName: 'Expiry Date', key: 'periodofexp' },
  ];
  tableData: PostedJobs[] = [];
  postedJobsForm: FormGroup;
  filteredData: PostedJobs[] = [];
fg: FormGroup<any>;
isSpinning$: Observable<boolean>;

  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router,
    private fb: FormBuilder,
    private postedJobsFormGroupService: PostedJobsFormGroupService,
    private spinnerService: SpinnerService,
  ) {
    this.postedJobsForm = this.fb.group({
      filterTable: new FormControl('Open and Paused'),
      postedJobs: this.fb.array([])
    });
    this.postedJobsFormGroupService.getAllPostedJobsFromFirestore('postingjob')
    this.postedJobsFormGroupService.updateUsersWithApplyJobCounts();
  }

  get items(): FormArray {
    return this.postedJobsForm.get('postedJobs') as FormArray;
  }

  ngOnInit() {
    this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
    this.postedJobsFormGroupService.updateUsersWithApplyJobCounts();
    this.postedJobsFormGroupService.getAllPostedJobsFromFirestore('postingjob')
      .then((data: PostedJobs[]) => {
        this.tableData = data.map(job => ({
          ...job,
          status:'opened',
          applyJobCount: job.applyJobCount ?? 0,

        }));
        this.fg = this.fb.group({
          status: ['opened']
        });
        console.log('Initial table data:', this.tableData);
        this.initializeForm(this.tableData);
        this.applyFilter(this.postedJobsForm.get('filterTable')?.value || 'Open and Paused');
        this.cdr.detectChanges();
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      })
      .catch((error: any) => {
        console.error('Error fetching posted jobs data:', error);
      });

    this.postedJobsForm.get('filterTable')?.valueChanges.subscribe((value) => {
      console.log('Filter value changed to:', value);
      this.applyFilter(value);
    });
  }

  initializeForm(jobs: PostedJobs[]) {
    const jobsArray = this.postedJobsForm.get('postedJobs') as FormArray;
    jobs.forEach(job => {
      const group = this.createJobFormGroup(job);
      jobsArray.push(group);
    });

    this.postedJobsForm.get('filterTable')?.valueChanges.subscribe((value) => {
      this.applyFilter(value);
    });
  }

  createJobFormGroup(job: PostedJobs): FormGroup {
    return this.fb.group({
      jobtitle: [job.jobtitle],
      companyname: [job.companyname],
      country: [job.country],
      language: [job.language],
      applyJobCount: [job.applyJobCount],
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
        skill0: [job.describe?.skill0],
        skill1: [job.describe?.skill1],
        skill2: [job.describe?.skill2],
      }),
      include: this.fb.group({
        time: [job.include?.time],
        resp0: [job.include?.resp0],
        resp1: [job.include?.resp1],
        resp2: [job.include?.resp2],
      }),
      periodofexp: this.fb.group({
        name: [job.periodofexp?.name],
      }),
      schedule: this.fb.group({
        name: [job.schedule?.name],
      }),
      status: [job.status || 'opened']
    });
  }

  applyFilter(filterValue: string) {
    if (filterValue === 'Open and Paused') {
      this.filteredData = this.tableData.filter(job => job.status === 'opened' || job.status === 'paused');
    } else if (filterValue === 'Closed') {
      this.filteredData = this.tableData.filter(job => job.status === 'closed');
    } else {
      this.filteredData = [...this.tableData];
    }
    this.totalCount = this.filteredData.length;
  }


  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
  }

  expandRow(index: number) {
    this.expandedRowIndex = this.expandedRowIndex === index ? -1 : index;
  }

  logStatusChange(item: PostedJobs) {
    console.log(`Status changed for ${item.jobtitle}:`, item.status);
  }
}

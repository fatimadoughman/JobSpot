import { PostedJobsFormGroupService } from './../form-groups/posted-jobs-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { PostedJobs } from '../models/posted-jobs.model';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { DropdownModule } from 'primeng/dropdown';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';


@Component({
  selector: 'app-posted-jobs',
  templateUrl: './posted-jobs.component.html',
  styleUrls: ['./posted-jobs.component.scss'],
  standalone: true,
  imports: [TableModule, DropdownModule, ReactiveFormsModule, SelectButtonModule]
})
export class PostedJobsComponent implements OnInit {
  fg: FormGroup;
  statusOptions: {name: string}[] = [
    { name: 'opened' },
    { name: 'paused'},
    { name: 'closed' },
  ];
  stateOptions: any[] = [
    { label: 'Open and Paused', value: 'Open and Paused' },
    { label: 'Closed', value: 'Closed' }
  ];
  selectedIndex: number;
  isEditMode: boolean = false;
  isExpanded: boolean = false;
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;
  tableColumns: {
    displayName: string;
    key: string;
  }[] = [
      {
        displayName: 'Job Title',
        key: 'JobTitle',
      }, {
        displayName: 'Job Type',
        key: 'JobType',
      }, {
        displayName: 'Candidates',
        key: 'candidates',
      }, {
        displayName: 'Expiry Date',
        key: 'expiryDate',
      },
    ];

  constructor(private cdr: ChangeDetectorRef,
    private router: Router,
    private postedJobsFormGroupService: PostedJobsFormGroupService
  ) { }

  // tableData: PostedJobs[] = []
  tableData: PostedJobs[] = [
    {
      JobTitle: 'Designer',
      JobType: 'part-time',
      candidates: 5,
      expiryDate: '10/5/2024'
    },
    {
      JobTitle: 'Developer',
      JobType: 'part-time',
      candidates: 15,
      expiryDate: '10/5/2024'
    },
    {
      JobTitle: 'Cheff',
      JobType: 'part-time',
      candidates: 6,
      expiryDate: '10/5/2024'
    },
    {
      JobTitle: 'Driver',
      JobType: 'part-time',
      candidates: 8,
      expiryDate: '10/5/2024'
    },
    {
      JobTitle: 'Software Engineer',
      JobType: 'part-time',
      candidates: 3,
      expiryDate: '10/5/2024'
    },
    {
      JobTitle: 'Teacher',
      JobType: 'part-time',
      candidates: 5,
      expiryDate: '10/5/2024'
    },
    {
      JobTitle: 'Doctor',
      JobType: 'part-time',
      candidates: 5,
      expiryDate: '10/5/2024'
    },
  ]
  ngOnInit() {
    this.fg = this.postedJobsFormGroupService.getFormGroup();
    this.cdr.detectChanges();
    this.totalCount = this.tableData.length;
  }

  onLazyLoad(event: any) {
    if (event.sortField) {
      this.pageIndex = event.first / event.rows;
      this.cdr.detectChanges();
      // this.billingManagementService.getActivity(this.invoiceId, this.pageIndex, this.pageSize, this.transactionsOrActivitiesFc.value);
    } else if (event.rows === this.pageSize) {
      this.pageIndex = event.first / event.rows;
      this.cdr.detectChanges();
      // this.billingManagementService.getActivity(this.invoiceId, this.pageIndex, this.pageSize, this.transactionsOrActivitiesFc.value);
    }
  }

  onShowDropdown(index: number) {
    this.selectedIndex = index;
    this.isEditMode = true;

  }

  onStatusEditInit(item: PostedJobs, index: number) {
    this.selectedIndex = index;
    this.isEditMode = true;
    // this.fg = this.postedJobsFormGroupService.getFormGroup();
    this.fg.patchValue({
      status: item.status
    })
    console.log(item.status)
  }

  onStatusEditCancel() {
    this.selectedIndex = undefined;
    this.isEditMode = false;
  }

  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
  }

  onExpand(index: number) {
    this.selectedIndex = index;
    this.isExpanded = !this.isExpanded;
  }
  
}

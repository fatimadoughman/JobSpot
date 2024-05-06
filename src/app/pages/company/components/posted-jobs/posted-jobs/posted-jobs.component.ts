import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { PostedJobs } from '../models/posted-jobs.model';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { DropdownModule } from 'primeng/dropdown';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
import { PostedJobsParentFormGroupService } from '../form-groups/posted-jobs-parent-form-group.service copy';
import { FormArrayService } from '@root/shared/services/form-array.service';


@Component({
  selector: 'app-posted-jobs',
  templateUrl: './posted-jobs.component.html',
  styleUrls: ['./posted-jobs.component.scss'],
  standalone: true,
  imports: [TableModule, DropdownModule, ReactiveFormsModule, SelectButtonModule]
})
export class PostedJobsComponent implements OnInit {
  expandedRowIndex: number = -1;
  statusOptions: {name: string}[] = [
    { name: 'opened' },
    { name: 'paused'},
    { name: 'closed' },
  ];
  stateOptions: any[] = [
    { label: 'Open and Paused', value: 'Open and Paused' },
    { label: 'Closed', value: 'Closed' }
  ];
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
    
    // tableData: PostedJobs[] = []
    tableData: PostedJobs[] = [
      {
        id: 0,
        JobTitle: 'Designer',
        JobType: 'part-time',
        candidates: 5,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
      {
        id: 1,
        JobTitle: 'Developer',
        JobType: 'part-time',
        candidates: 15,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
      {
        id: 2,
        JobTitle: 'Cheff',
        JobType: 'part-time',
        candidates: 6,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
      {
        id: 3,
        JobTitle: 'Driver',
        JobType: 'part-time',
        candidates: 8,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
      {
        id: 4,
        JobTitle: 'Software Engineer',
        JobType: 'part-time',
        candidates: 3,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
      {
        id: 5,
        JobTitle: 'Teacher',
        JobType: 'part-time',
        candidates: 5,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
      {
        id: 6,
        JobTitle: 'Doctor',
        JobType: 'part-time',
        candidates: 5,
        expiryDate: '10/5/2024',
        description: 'Graphic Designer needed for creating visually engaging graphics across digital and print media, requiring proficiency in Adobe Creative Suite and offering remote flexibility with competitive compensation.',
        salary: '$50,000 - $70,000 per year',
        role: 'Remote (US)'
      },
    ]

  constructor(private cdr: ChangeDetectorRef,
    private router: Router,
    private postedJobsParentFormGroupService: PostedJobsParentFormGroupService,
    private formArrayService: FormArrayService
  ) { }

  get fg(): FormGroup {
    return this.postedJobsParentFormGroupService.getFormGroup();
  }

  get items() {
    return this.formArrayService.getFormArrayItems('items', this.fg);
  }

  ngOnInit() {
    this.postedJobsParentFormGroupService.initialize(this.tableData);
    this.cdr.detectChanges();
    this.totalCount = this.tableData.length;
  }

  getStatusFg(index: number) {
    return this.items.controls[index] as FormGroup;
  }

  openPostJob() {
    this.router.navigate([`${ApplicationRoutes.BasicInfo}`]);
    console.log(this.fg.value);
  }

  expandRow(index: number) {
    this.expandedRowIndex = this.expandedRowIndex === index ? -1 : index;
  }
  
}

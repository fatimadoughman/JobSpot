import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TableModule } from 'primeng/table';
import { Candidates } from '../models/candidates.model';
import { FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
import { CandidatesFormGroupService } from '../form-groups/candidates-form-group.service';
import { PostedJobsFormGroupService } from '../../posted-jobs/form-groups/posted-jobs-form-group.service';
import { DropdownModule } from 'primeng/dropdown';
import { MatMenuModule } from '@angular/material/menu';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.scss'],
  standalone: true,
  imports: [TableModule, ReactiveFormsModule, SelectButtonModule, DropdownModule, MatMenuModule,
    AsyncPipe, MatProgressSpinnerModule
  ]
})
export class CandidatesComponent implements OnInit {
  fg: FormGroup;
  jobTitles: { name: string }[] = [];
  interestedOptions: any[] = [
    { icon: 'pi pi-check', value: 'accepted' },
    { icon: 'pi pi-question', value: 'pending' },
    { icon: 'pi pi-times', value: 'refused' }
  ];
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;
  selectedJobTitle: string = ''; // Add selected job title property
  previousSelectedJobTitle: string = ''; // Add previous selected job title property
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
  ) { }

  candidatesForm: FormGroup;

  ngOnInit() {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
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
      // Filter candidates only if a job title is selected
      const filteredCandidates = this.tableData.filter(candidate => candidate.jobtitle === this.selectedJobTitle);
      this.totalCount = filteredCandidates.length;
      if (this.selectedJobTitle !== this.previousSelectedJobTitle) {
        // Filter candidates only if a different job title is selected
        const filteredCandidates = this.tableData.filter(candidate => candidate.jobtitle === this.selectedJobTitle);
        this.totalCount = filteredCandidates.length;
        this.tableData = filteredCandidates;
      } else {this.loadCandidatesData();
        this.postedJobService.getAllPostedJobsFromFirestore('postingjob')
        .then((postedJobs: any[]) => {
          this.jobTitles = postedJobs.map(job => ({ name: job.jobtitle }));

          this.cdr.detectChanges();
        })
        // If the newly selected job title is the same as the previous one,
        // display all jobs and then filter again

        return;
      }

    } else {
      // Reset the tableData to the original dataset when no job title is selected
      if (!this.isFilteredData()) {
        this.loadCandidatesData();
      }
    }

    // Update the previous selected job title
    this.previousSelectedJobTitle = this.selectedJobTitle;
  }


  isFilteredData(): boolean {
    // Check if the current tableData is already filtered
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


}

import { CandidatesFormGroupService } from './../form-groups/candidates-form-group.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { SelectButtonModule } from 'primeng/selectbutton';
import { TableModule } from 'primeng/table';
import { Candidates } from '../models/candidates.model';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.scss'],
  standalone: true,
  imports: [TableModule, DropdownModule, ReactiveFormsModule, SelectButtonModule, MatMenuModule]
})
export class CandidatesComponent implements OnInit {

  fg: FormGroup;
  jobTitles: {name: string}[] = [
    { name: 'All Jobs' },
    { name: 'Designer' },
    { name: 'Developer'},
    { name: 'Cheff' },
    { name: 'Driver' },
    { name: 'Software Engineer' },
  ];
  interestedOptions: any[] = [
    { icon: 'pi pi-check', value: 'accepted' },
    { icon: 'pi pi-question', value: 'pending' },
    { icon: 'pi pi-times', value: 'refused' }
  ];
  selectedIndex: number;
  isEditMode: boolean = false;
  totalCount: number;
  pageSize = 5;
  pageIndex = 0;
  tableColumns: {
    displayName: string;
    key: string;
  }[] = [
      {
        displayName: 'Name',
        key: 'name',
      }, {
        displayName: 'Email',
        key: 'email',
      }, {
        displayName: 'Skills',
        key: 'skills',
      }, {
        displayName: 'Recent experience',
        key: 'experience',
      },
    ];

  constructor(private cdr: ChangeDetectorRef,
    private candidatesFormGroupService: CandidatesFormGroupService
  ) { }

  // tableData: Candidates[] = []
  tableData: Candidates[] = [
    {
      name: 'Fatima Tarhini',
      email: 'fatimatarhini177@gmail.com',
      skills: 'angular',
      experience: 'Assentify'
    },
    {
      name: 'Doughi',
      email: 'fatimadoughman710@gmail.com',
      skills: 'firebase',
      experience: 'Libanux'
    },
    {
      name: 'Tarek',
      email: 'tarek@gmail.com',
      skills: 'react',
      experience: 'Monty Mobile'
    },
    {
      name: 'Fatima Tarhini',
      email: 'fatimatarhini177@gmail.com',
      skills: 'angular',
      experience: 'Assentify'
    },
    {
      name: 'Doughi',
      email: 'fatimadoughman710@gmail.com',
      skills: 'firebase',
      experience: 'Libanux'
    },
    {
      name: 'Tarek',
      email: 'tarek@gmail.com',
      skills: 'react',
      experience: 'Monty Mobile'
    },
  ]
  ngOnInit() {
    this.fg = this.candidatesFormGroupService.getFormGroup();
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

}

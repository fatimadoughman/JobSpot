import { CandidatesParentFormGroupService } from './../form-groups/candidates-parent-form-group.service copy';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { SelectButtonModule } from 'primeng/selectbutton';
import { TableModule } from 'primeng/table';
import { Candidates } from '../models/candidates.model';
import { MatMenuModule } from '@angular/material/menu';
import { FormArrayService } from '@root/shared/services/form-array.service';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.scss'],
  standalone: true,
  imports: [TableModule, DropdownModule, ReactiveFormsModule, SelectButtonModule, MatMenuModule]
})
export class CandidatesComponent implements OnInit {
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

    // tableData: Candidates[] = []
    tableData: Candidates[] = [
      {
        id: 0,
        name: 'Fatima Tarhini',
        email: 'fatimatarhini177@gmail.com',
        skills: 'angular',
        experience: 'Assentify'
      },
      {
        id: 1,
        name: 'Doughi',
        email: 'fatimadoughman710@gmail.com',
        skills: 'firebase',
        experience: 'Libanux'
      },
      {
        id: 2,
        name: 'Tarek',
        email: 'tarek@gmail.com',
        skills: 'react',
        experience: 'Monty Mobile'
      },
      {
        id: 3,
        name: 'Fatima Tarhini',
        email: 'fatimatarhini177@gmail.com',
        skills: 'angular',
        experience: 'Assentify'
      },
      {
        id: 4,
        name: 'Doughi',
        email: 'fatimadoughman710@gmail.com',
        skills: 'firebase',
        experience: 'Libanux'
      },
      {
        id: 5,
        name: 'Tarek',
        email: 'tarek@gmail.com',
        skills: 'react',
        experience: 'Monty Mobile'
      },
    ]

  constructor(private cdr: ChangeDetectorRef,
    private candidatesParentFormGroupService: CandidatesParentFormGroupService,
    private formArrayService: FormArrayService
  ) { }

  get fg(): FormGroup {
    return this.candidatesParentFormGroupService.getFormGroup();
  }

  get items() {
    return this.formArrayService.getFormArrayItems('items', this.fg);
  }

  ngOnInit() {
    this.candidatesParentFormGroupService.initialize(this.tableData);
    this.cdr.detectChanges();
    this.totalCount = this.tableData.length;
  }

  getInterestedFg(index: number) {
    return this.items.controls[index] as FormGroup;
  }

}

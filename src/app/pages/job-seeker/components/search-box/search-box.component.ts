import {  ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MatDividerModule } from '@angular/material/divider';
import { DropdownModule } from 'primeng/dropdown';
import { SearchBoxFormGroupService } from './form-groups/search-box-form-group.service';

@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [MatIconModule, TextInputComponent,MatDividerModule,DropdownModule,ReactiveFormsModule],
  templateUrl: './search-box.component.html',
  styleUrls: ['./search-box.component.scss']
})
export class SearchBoxComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  @Input() title: string;
  @Input() description: string;
  @Input() example: string;
  @Input() placeholder:string;
  @Input() lineSrc:string;
  @Input() lineWidth:number;
  @Input() Searchtype:string;
  showErrorMessage = false;
  locationOptions: {name: string}[] = [
    { name: 'Beirut' },
    { name: 'Saida'},
    { name: 'Tyre' },
    { name: 'Nabatieh' },
    { name: 'Beirut,Ashrafeye' }
  ];

  constructor(private searchBoxFormGroupService: SearchBoxFormGroupService,
    private cdr: ChangeDetectorRef) {
    super();
  }

  ngOnInit(): void {
    this.fg = this.searchBoxFormGroupService.getFormGroup();

  }
  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }
onClickSearch() {
  if (this.fg.valid) {console.log(this.fg.value)
    //api call
  } else {
    this.showErrorMessage = true;
    this.cdr.detectChanges();
    console.log(this.fg.value)
  }
}
}


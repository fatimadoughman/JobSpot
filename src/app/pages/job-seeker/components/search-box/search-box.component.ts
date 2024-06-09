import {  ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { MatDividerModule } from '@angular/material/divider';
import { DropdownModule } from 'primeng/dropdown';
import { SearchBoxFormGroupService } from './form-groups/search-box-form-group.service';
import { EventEmitter, Output } from '@angular/core';
import { LocationDropdown } from './models/location-dropdown.enum';
@Component({
  selector: 'app-search-box',
  standalone: true,
  imports: [MatIconModule, TextInputComponent,MatDividerModule,DropdownModule,ReactiveFormsModule,FormsModule],
  templateUrl: './search-box.component.html',
  styleUrls: ['./search-box.component.scss']
})
export class SearchBoxComponent extends BaseComponent implements OnInit {
  fg: FormGroup;
  @Input() title: string;
  @Input() description: string;
  @Input() example: string;
  @Input() placeholder: string;
  @Input() lineSrc: string;
  @Input() lineWidth: number;
  @Input() Searchtype: string;
  @Output() search = new EventEmitter<{ jobTitle: string, city:string }>();


  showErrorMessage = false;
  locationOptions = LocationDropdown
  @Output() clearInput = new EventEmitter<void>();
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
    if (this.fg.valid) {
      const jobTitle = this.getFormControl('jobTitle').value;
      const country = this.getFormControl('location').value;
      const city = country.city;

      this.search.emit({ jobTitle, city });
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }


  inputValue: string = '';

  onInputChanged() {
    const trimmedValue = this.inputValue.trim();
    if (!trimmedValue) {
      this.clearInput.emit();
    }
}

@Input() formGroup: FormGroup;

@Output() clear = new EventEmitter<void>();



onSearch() {
  this.search.emit(this.formGroup.value);
}

onClear() {
  this.formGroup.reset();
  this.clear.emit();
}

}

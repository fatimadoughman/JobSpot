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
  @Output() search = new EventEmitter<{ jobTitle: string, location: string, title: string }>();


  showErrorMessage = false;
  // locationOptions: { name: string }[] = [
  //   { name: 'Beirut' },
  //   { name: 'Saida' },
  //   { name: 'Tyre' },
  //   { name: 'Nabatieh' },
  //   { name: 'Beirut, Ashrafiyeh' }
  // ];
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
        const location = this.getFormControl('location').value;
        const title = this.getFormControl('companyname').value;
        this.search.emit({ jobTitle, location, title});
      } else {
        this.showErrorMessage = true;
        this.cdr.detectChanges();
      }
    }


  inputValue: string = '';


  // other methods...

  onInputChanged() {
    const trimmedValue = this.inputValue.trim();
    if (!trimmedValue) {
      this.clearInput.emit(); // Emit clearInput event when input is cleared
    }
}
}

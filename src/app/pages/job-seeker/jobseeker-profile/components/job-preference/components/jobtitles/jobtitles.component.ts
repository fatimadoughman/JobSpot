import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { JobtitlesService } from '../../form-groups/jobtitles-form-group.service';
import { AsyncPipe, NgClass } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { AuthService } from '@root/authentication/services/auth.service';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

@Component({
  selector: 'app-jobtitles',
  templateUrl: './jobtitles.component.html',
  styleUrls: ['./jobtitles.component.scss'],
  standalone:true,
  imports:[DialogModule,MatDividerModule,ButtonModule,TextInputComponent,ReactiveFormsModule,
    AsyncPipe, MatProgressSpinnerModule, NgClass]
})
export class jobtitlesComponent  extends  BaseComponent implements OnInit{
  fg:FormGroup;
  jobTitles: string[] = ['m'];
  visible: boolean = false;
  buttonDisabled: boolean = false;
  userId : string;
  isSpinning$: Observable<boolean>;
  jobtitlesInfo: any;

  get isAddButtonDisabled() {
    return this.jobTitles.length == 3;
  }

  constructor(
    private jobtitlesformgroupservice:JobtitlesService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService ) { super();  }
      
  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.jobtitlesformgroupservice.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.jobtitlesInfo = data;
        this.patchForm();
        this.spinnerService.stopSpinner();
      }).catch((error) => {
        console.error(error);
        this.spinnerService.stopSpinner();
      });
    }
  }

  async getUserDataFromFirestore(collection: string, docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, collection, docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.error(`No document found with ID: ${docId}`);
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data from Firestore:', error);
      return null;
    }
  }

  patchForm() {
    if (this.jobtitlesInfo) {
      const formValues = {
        jobtitle0: this.jobtitlesInfo.profile.jobPreferences.jobTitles?.jobtitle0 || this.fg.controls['jobtitle0'].value || '',
        jobtitle1: this.jobtitlesInfo.profile.jobPreferences.jobTitles?.jobtitle1 || this.fg.controls['jobtitle1'].value || '',
        jobtitle2: this.jobtitlesInfo.profile.jobPreferences.jobTitles?.jobtitle2 || this.fg.controls['jobtitle2'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  async save() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.jobtitlesformgroupservice.addFormDataToFirestore(userData);
        this.visible=false;
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.jobtitlesInfo = data;
            this.patchForm();
            this.spinnerService.stopSpinner();
          }).catch((error) => {
            console.error(error);
            this.spinnerService.stopSpinner();
          });
        }
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.cdr.detectChanges();
      }
    } else {
      this.cdr.detectChanges();
    }
  }

  showDialog() {
    this.visible = true;
    this.jobTitles = [
      this.fg.get('jobtitle0').value,
      this.fg.get('jobtitle1').value,
      this.fg.get('jobtitle2').value,
    ].filter(value => value !== '');
    if(this.fg.get('jobtitle0').value == ''){
      this.jobTitles = [''];
    }
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  addInput() {
    this.jobTitles.push('');
    if (this.jobTitles.length == 3) {
      this.buttonDisabled = true;
    }
  }

  removeJobTitle(index: number) {
    this.jobTitles.splice(index, 1);
    this.fg.get('jobtitle'+ index).setValue('');
    this.buttonDisabled = false;
  }

  cancel(){
    this.visible=false;
  }

}

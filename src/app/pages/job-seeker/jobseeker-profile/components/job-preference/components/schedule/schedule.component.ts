import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { CheckboxModule } from 'primeng/checkbox';
import { ScheduleService } from '../../form-groups/schedule-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { AuthService } from '@root/authentication/services/auth.service';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.scss'],
  standalone:true,
  imports:[ReactiveFormsModule,MatDivider,ButtonModule,DialogModule,CheckboxModule, 
    AsyncPipe, MatProgressSpinnerModule]
})
export class scheduleComponent extends  BaseComponent implements OnInit {
  fg:FormGroup;
  visible: boolean = false;
  userId : string;
  scheduleInfo: any;
  isSpinning$: Observable<boolean>;

  constructor(
    private scheduleformgroupservice:ScheduleService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService ) { super();  }

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.scheduleformgroupservice.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.scheduleInfo = data;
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
    if (this.scheduleInfo) {
      const formValues = {
        mondayToFriday: this.scheduleInfo.profile.jobPreferences.schedules.days?.mondayToFriday || this.fg.controls['mondayToFriday'].value || '',
        weekendsAsNeeded: this.scheduleInfo.profile.jobPreferences.schedules.days?.weekendsAsNeeded || this.fg.controls['weekendsAsNeeded'].value || '',
        weekendsOnly: this.scheduleInfo.profile.jobPreferences.schedules.days?.weekendsOnly || this.fg.controls['weekendsOnly'].value || '',
        noWeekends: this.scheduleInfo.profile.jobPreferences.schedules.days?.noWeekends || this.fg.controls['onCall'].value || '',
        holidays: this.scheduleInfo.profile.jobPreferences.schedules.days?.holidays || this.fg.controls['holidays'].value || '',
        
        onCall: this.scheduleInfo.profile.jobPreferences.schedules.schedule?.onCall || this.fg.controls['onCall'].value || '',
        chooseYourOwnHours: this.scheduleInfo.profile.jobPreferences.schedules.schedule?.chooseYourOwnHours || this.fg.controls['chooseYourOwnHours'].value || '',
        overtime: this.scheduleInfo.profile.jobPreferences.schedules.schedule?.overtime || this.fg.controls['overtime'].value || '',
        
        fourHourShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.fourHourShift || this.fg.controls['fourHourShift'].value || '',
        eightHourShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.eightHourShift || this.fg.controls['eightHourShift'].value || '',
        tenHourShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.tenHourShift || this.fg.controls['tenHourShift'].value || '',
        twelveHourShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.twelveHourShift || this.fg.controls['twelveHourShift'].value || '',
        dayShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.dayShift || this.fg.controls['dayShift'].value || '',
        nightShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.nightShift || this.fg.controls['nightShift'].value || '',
        eveningShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.eveningShift || this.fg.controls['eveningShift'].value || '',
        noNights: this.scheduleInfo.profile.jobPreferences.schedules.shift?.noNights || this.fg.controls['noNights'].value || '',
        overnightShift: this.scheduleInfo.profile.jobPreferences.schedules.shift?.overnightShift || this.fg.controls['overnightShift'].value || '',
        afterSchool: this.scheduleInfo.profile.jobPreferences.schedules.shift?.afterSchool || this.fg.controls['afterSchool'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  async save() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const days = {
          mondayToFriday: this.fg.get('mondayToFriday').value,
          weekendsAsNeeded: this.fg.get('weekendsAsNeeded').value,
          weekendsOnly: this.fg.get('weekendsOnly').value,
          noWeekends: this.fg.get('noWeekends').value,
          holidays: this.fg.get('holidays').value
        };
        const schedule = {
          onCall: this.fg.get('onCall').value,
          chooseYourOwnHours: this.fg.get('chooseYourOwnHours').value,
          overtime: this.fg.get('overtime').value,
        };
        const shift = {
          fourHourShift: this.fg.get('fourHourShift').value,
          eightHourShift: this.fg.get('eightHourShift').value,
          tenHourShift: this.fg.get('tenHourShift').value,
          twelveHourShift: this.fg.get('twelveHourShift').value,
          dayShift: this.fg.get('dayShift').value,
          nightShift: this.fg.get('nightShift').value,
          eveningShift: this.fg.get('eveningShift').value,
          noNights: this.fg.get('noNights').value,
          overnightShift: this.fg.get('overnightShift').value,
          afterSchool: this.fg.get('afterSchool').value
        };
        await this.scheduleformgroupservice.addFormDataToFirestore(days, schedule, shift);
        this.visible=false;
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.scheduleInfo = data;
            this.patchForm();
            this.spinnerService.stopSpinner();
          }).catch((error) => {
            console.error(error);
            this.spinnerService.stopSpinner();
          });
        }
        this.getSelectedDays();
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

  getSelectedDays(): string {
    const days = [];
    const jobPreferences = this.scheduleInfo?.profile?.jobPreferences?.schedules?.days;
    
    if (jobPreferences?.mondayToFriday && jobPreferences?.mondayToFriday != '') {
        days.push('Monday to Friday');
    }
    if (jobPreferences?.weekendsAsNeeded && jobPreferences?.weekendsAsNeeded != '') {
        days.push('Weekends as needed');
    }
    if (jobPreferences?.weekendsOnly && jobPreferences?.weekendsOnly != '') {
        days.push('Weekends only');
    }
    if (jobPreferences?.noWeekends && jobPreferences?.noWeekends != '') {
        days.push('No weekends');
    }
    if (jobPreferences?.holidays && jobPreferences?.holidays != '') {
        days.push('Holidays');
    }

    return days.join(' - ');
}

  showDialog() {
    this.visible = true;
  }
  
  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  cancel(){
    this.visible=false;
  }

}

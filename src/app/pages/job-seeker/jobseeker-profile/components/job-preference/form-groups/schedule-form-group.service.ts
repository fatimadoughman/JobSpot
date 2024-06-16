import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '@root/authentication/services/auth.service';
import { Schedule } from '@root/pages/job-seeker/jobseeker-profile/models/jobseeker-edit-profile.model';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {


  constructor(public fb: FormBuilder, private authservice:AuthService) { }
  getFormGroup(): FormGroup {
    return new FormGroup({
      mondayToFriday: new FormControl(null),
      weekendsAsNeeded: new FormControl(null),
      weekendsOnly: new FormControl(null),
      noWeekends: new FormControl(null),
      holidays: new FormControl(null),

      onCall: new FormControl(null),
      chooseYourOwnHours: new FormControl(null),
      overtime: new FormControl(null),
  
      fourHourShift: new FormControl(null),
      eightHourShift: new FormControl(null),
      tenHourShift: new FormControl(null),
      twelveHourShift: new FormControl(null),
      dayShift: new FormControl(null),
      nightShift: new FormControl(null),
      eveningShift: new FormControl(null),
      noNights: new FormControl(null),
      overnightShift: new FormControl(null),
      afterSchool: new FormControl(null),
    });
  }

  getValueFromFormGroup(fg: FormGroup):Schedule{
    return {
      mondayToFriday: fg.controls.mondayToFriday.value,
      weekendsAsNeeded: fg.controls.weekendsAsNeeded.value,
      weekendsOnly: fg.controls.weekendsOnly.value,
      noWeekends: fg.controls.noWeekends.value,
      holidays: fg.controls.holidays.value,

      onCall: fg.controls.onCall.value,
      chooseYourOwnHours: fg.controls.chooseYourOwnHours.value,
      overtime: fg.controls.overtime.value,
  
      fourHourShift: fg.controls.fourHourShift.value,
      eightHourShift: fg.controls.eightHourShift.value,
      tenHourShift: fg.controls.tenHourShift.value,
      twelveHourShift: fg.controls.twelveHourShift.value,
      dayShift: fg.controls.dayShift.value,
      nightShift: fg.controls.nightShift.value,
      eveningShift: fg.controls.eveningShift.value,
      noNights: fg.controls.noNights.value,
      overnightShift: fg.controls.overnightShift.value,
      afterSchool: fg.controls.afterSchool.value,
    };
  }

  async addFormDataToFirestore(daysData: any, scheduleData: any, shiftData: any) {
    const db = getFirestore();
    const userId = this.authservice.getDocId();
    const userDocRef = doc(db, 'Users', userId);
    const userDocSnapshot = await getDoc(userDocRef);
  
    if (userDocSnapshot.exists()) {
      const existingUserData = userDocSnapshot.data();
      const updatedUserData = {
        ...existingUserData,
        profile: {
          ...(existingUserData.profile || {}),
          jobPreferences: {
            ...(existingUserData.profile?.jobPreferences || {}),
            schedules: {
              ...(existingUserData.profile?.jobPreferences?.schedule || {}),
              days: daysData,
              schedule: scheduleData,
              shift: shiftData,
            }
          }
        }
      };
      await setDoc(userDocRef, updatedUserData);
    }
  }

}

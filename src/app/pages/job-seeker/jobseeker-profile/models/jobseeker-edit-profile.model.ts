export interface JobseekerEditProfile{
firstname:string;
lastname:string;
phone:string;
email:string;
location:string;
linkedIn: string;
}
export interface JobSeekerProfile{
  linkedIn: string;
  name: string;
  email: string;
  phone: number;
  location: string;
  profilePhoto: File;
}
export interface ReadyToWork{
    readytowork: boolean;
    dateofbeingready:Date;
}
export interface Education{
   level:string;
   field:string;
}
export interface Skills{
  skill1:string;
  skill2:string;
  skill3:string;
  year:number;
}
export interface Certificate{
  certificate1:string,
  certificate2:string,
  certificate3:string,
}
 export interface Recent{
  jobtitle1:string;
  company1:string;
  jobtitle2:string;
  company2:string;
 }
 export interface Language{
language1: string;
proficiency1: string
language2: string;
proficiency2: string
 }
export interface JobTypes{
  fullTime:boolean;
  partTime:boolean;
  internship:boolean;
  contract:boolean;
}
export interface Jobtitles{
  jobtitle0:string;
  jobtitle1:string;
  jobtitle2:string;
}
export interface Schedule{
  mondayToFriday: boolean;
  weekendsAsNeeded: boolean;
  weekendsOnly: boolean;
  noWeekends: boolean;
  holidays: boolean;

  onCall: boolean;
  chooseYourOwnHours: boolean;
  overtime: boolean;
  
  fourHourShift: boolean;
  eightHourShift: boolean;
  tenHourShift: boolean;
  twelveHourShift: boolean;
  dayShift: boolean;
  nightShift: boolean;
  eveningShift: boolean;
  noNights: boolean;
  overnightShift: boolean;
  afterSchool: boolean;
}
export interface MinimumPayment{
  base:number;
  period:string;
}

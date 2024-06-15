export interface JobseekerEditProfile{
firstname:string;
lastname:string;
phone:string;
email:string;
location:string;
  }
export interface JobSeekerProfile{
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
  jobtype:string;
}
export interface Jobtitles{
  jobtitle:string;
}
export interface Schedule{
  days:string;
  shift:string;
  schedule:string;
}
export interface MinimumPayment{
  base:number;
  period:string;
}

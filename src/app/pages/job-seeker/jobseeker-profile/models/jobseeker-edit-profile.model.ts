export interface JobseekerEditProfile{
firstname:string;
lastname:string;
phone:string;
email:string;
location:string;
  }
export interface JobSeekerProfilePhoto{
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
  skill:string;
  year:number;
}
export interface Certificate{
  name:string,
}
 export interface Recent{
  jobtitle:string;
  company:string;
 }
 export interface Language{
language:string;
proficiency :string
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

export interface  BasicInfo{
  jobtitle:string,
  schedule:string,
  nbofposition:number,
  periodofexp:string,
  country:string,
  language:string,
  companyname:string,
}

export interface Decsribe
{
  jobdescr:string;
  rolelocation:string;
  skills:string;
}
export interface Include{
  time:string;
  responsibilities:string;
}
export interface Compensation{
  typeofpay:string;
  min:string;
  max:string;
  rate:string;
  single:string;
}
export interface ReviewJob {
  jobtitle: string;
  schedule?: string;
  nbofposition?: number;
  periodofexp?: string;
  country?: string;
  language?: string;
  companyname?: string;
  desc:string;
  paymin:string;
  paymax:string;
  paysingle:string;
  rate:string;
  jobtype:string;
  skills:string;
  resp:string;
  rolelocation:string;
  companySize:number
}

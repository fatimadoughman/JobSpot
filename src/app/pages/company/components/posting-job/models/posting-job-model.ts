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
  skill0:string;
  skill1:string;
  skill2:string;
}
export interface Include{
  time:string;
  resp0:string;
  resp1:string;
  resp2:string;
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
  skill0:string;
  skill1:string;
  skill2:string;
  resp0:string;
  resp1:string;
  resp2:string;
  rolelocation:string;
  companySize:number
}

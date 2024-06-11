export interface Compansation {
  max: string;
  min: string;
  rate: {
      value: string;

  };
  single: string | null;
  typeofpay: {
      name: string;
      value: string;
  };
}

export interface Describe {
  jobdesc: string;
  rolelocation: string;
  skills: string;
}

export interface Include {
  responsibilities: string;
  time: string;
}

export interface PeriodOfExp {
  name: string;
}

export interface Schedule {
  name: string;
}

export interface PostedJobs {
  status: string;
  id: string;
  jobtitle: string;
  companyname: string;
  country: string;
  language: string;
  nbofposition: string;
  userId: string;
  postingid: string;
  compansation: Compansation;
  describe: Describe;
  include: Include;
  periodofexp: PeriodOfExp;
  schedule: Schedule;
  applyJobCount: number;

}

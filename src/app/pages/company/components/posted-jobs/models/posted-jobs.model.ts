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
  skill0: string;
  skill1: string;
  skill2: string;
}

export interface Include {
  resp0: string;
  resp1: string;
  resp2: string;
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

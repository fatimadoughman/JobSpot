import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CardOpenJobsComponent } from '../card-open-jobs/card-open-jobs.component';
import { NgClass } from '@angular/common';
import {  ActivatedRoute, ParamMap, Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { PostedJobsFormGroupService } from '@root/pages/company/components/posted-jobs/form-groups/posted-jobs-form-group.service';


@Component({
  selector: 'app-open-jobs',
  templateUrl: './open-jobs.component.html',
  styleUrls: ['./open-jobs.component.scss'],
  standalone: true,
  imports: [CardOpenJobsComponent, NgClass]
})
export class OpenJobsComponent implements OnInit {

  currentIndex = 0;
  slotsToShow = 4;
   filteredData:{ icon: string, title: string, jobdesc: string, skill0: string }[] = [];

  totalCount: any;
  tableData: any;
  JobDescription: any;

  get isNextButtonDisabled() {
    return this.currentIndex + this.slotsToShow >= this.filteredData.length;
  }

  get isPreviousButtonDisabled() {
    return this.currentIndex - this.slotsToShow < 0;
  }

  get isFirstButtonDisabled() {
    return this.currentIndex === 0;
  }

  get isLastButtonDisabled() {
    return this.currentIndex >= (Math.ceil(this.filteredData.length / this.slotsToShow) - 1) * this.slotsToShow;
  }

  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router,
    private postedJobsFormGroupService: PostedJobsFormGroupService,
    private route:ActivatedRoute
  ) { }

  ngOnInit(): void {

    // this.route.paramMap.subscribe((params: ParamMap) => {
    //   const jobData = params.get('data');
    //   this.JobDescription = JSON.parse(jobData);
    //   console.log(this.JobDescription)
    // });
  this.route.paramMap.subscribe((params: ParamMap) => {
    const jobData = params.get('data');
    this.JobDescription = JSON.parse(jobData);
    const companyName = this.JobDescription?.companyName || '';
    this.fetchJobs(companyName);
    console.log(companyName);
  });
  }


  // async fetchJobs() {
  //   try {  const takeFirstTwoWords = (text: string) => text.split(' ').slice(0, 4).join(' ');
  //     const jobs = await this.postedJobsFormGroupService.getAllPostedJobsFromFirestorey('postingjob');
  //     this.filteredData = jobs.map(job => ({
  //       icon: job.profileUrl || 'default-icon.png',
  //       title: job.jobtitle || '',
  //       location: job.describe?.rolelocation || '',
  //       buttons: job.describe?.skill0,


  //       skill0 : takeFirstTwoWords(  job.describe?.skill0 || '') +'...',

  //         jobTitle: job.jobtitle || '',
  //         companyName: job.companyname || '',
  //         // location: job.describe?.rolelocation || '',
  //         // counter: company.counter || '',
  //         jobType: job.include?.time || '',
  //         language: job.language || '',
  //         country: job.country || '',
  //         profileUrl: job.profileUrl || '',
  //         // website: additionalInfo.website || '',
  //         // yearFounded: aboutCompany?.yearFounded || '',
  //         // jobDomain: aboutCompany.jobDomain || '',
  //         // jobLocation: aboutCompany.jobLocation || '',
  //         // companySize: additionalInfo.companySize || '',
  //         // description: additionalInfo.description || '',
  //         // benefits: payAndBenefits.benefits || [],
  //         // minPay: payAndBenefits.minPay || '',
  //         // paymentUnit: payAndBenefits.paymentUnit?.name || '',
  //         describe: {
  //           jobdesc: job.describe?.jobdesc || ''
  //         },

  //         category: [
  //           job.describe?.skill0 || '',
  //           job.describe?.skill1 || '',
  //           job.describe?.skill2 || '',
  //         ] || [],
  //         resp: [
  //           job.include?.resp0 || '',
  //           job.include?.resp1 || '',
  //           job.include?.resp2 || '',
  //         ] || [],
  //         compansation: {
  //           min: job.compansation?.min || '',
  //           max: job.compansation?.max || '',
  //           rate: job.compansation?.rate?.value || '',
  //           single: job.compansation?.single || '',
  //         },
  //         numberOfPositions: job.nbofposition || '',
  //         periodOfExpire: job.periodofexp?.name || '',
  //         schedule: job.schedule?.name || '',
  //         userId: job.userId || '',
  //         imageUrl: job.imageUrl || '',

  //           // email: company.email || '',
  //           // name: company.name || '',
  //           // type: company.type || '',
  //           // uid: company.uid || '',
  //           // facebook: onlinepresence.facebook || '',
  //           // linkedIn: onlinepresence.linkedIn || '',
  //           // others: company.onlinepresence?.others || ''









  //     }));
  //     this.totalCount = this.filteredData.length;
  //     this.cdr.detectChanges();
  //   }catch{}
  //   }




  async fetchJobs(companyName: string) {
    try {
      const takeFirstTwoWords = (text: string) => text.split(' ').slice(0, 4).join(' ');
      const takeFirst15Words = (text: string) => text.split(' ').slice(0, 16).join(' ');
      const jobs = await this.postedJobsFormGroupService.getAllPostedJobsFromFirestorey('postingjob');
      this.filteredData = jobs
        .filter(job => job?.companyname === companyName)
        .map(job => ({
          icon: job.profileUrl || 'default-icon.png',
          title: job.jobtitle || '',
          location: job.describe?.rolelocation || '',
          buttons: job.describe?.skill0,
          skill0: takeFirstTwoWords(job.describe?.skill0 || '') + '...',
          jobTitle: job.jobtitle || '',
          companyName: job.companyname || '',
          jobType: job.include?.time || '',
          language: job.language || '',
          country: job.country || '',
          profileUrl: job.profileUrl || '',
          jobdesc: takeFirst15Words(job.describe?.jobdesc || '') + '...',
          describe: {
            jobdesc: job.describe?.jobdesc || ''
          },
          category: [
            job.describe?.skill0 || '',
            job.describe?.skill1 || '',
            job.describe?.skill2 || '',
          ] || [],
          resp: [
            job.include?.resp0 || '',
            job.include?.resp1 || '',
            job.include?.resp2 || '',
          ] || [],
          compansation: {
            min: job.compansation?.min || '',
            max: job.compansation?.max || '',
            rate: job.compansation?.rate?.value || '',
            single: job.compansation?.single || '',
          },

          numberOfPositions: job.nbofposition || '',
          periodOfExpire: job.periodofexp?.name || '',
          schedule: job.schedule?.name || '',
          userId: job.userId || '',
          imageUrl: job.imageUrl || ''
        }));
      this.totalCount = this.filteredData.length;
      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  }

  handleNextButton() {
    if (!this.isNextButtonDisabled) {
      this.currentIndex += this.slotsToShow;
      this.cdr.detectChanges();
    }
  }

  handlePreviousButton() {
    if (!this.isPreviousButtonDisabled) {
      this.currentIndex -= this.slotsToShow;
      this.cdr.detectChanges();
    }
  }

  handleLastButton() {
    if (!this.isLastButtonDisabled) {
      this.currentIndex = (Math.ceil(this.filteredData.length / this.slotsToShow) - 1) * this.slotsToShow;
      this.cdr.detectChanges();
    }
  }

  handleFirstButton() {
    if (!this.isFirstButtonDisabled) {
      this.currentIndex = 0;
      this.cdr.detectChanges();
    }
  }


  openJobDescription(jobData: any) {
    if (jobData) {
        this.router.navigate([`${ApplicationRoutes.JobDescription}`, { data: JSON.stringify(jobData) }]);
    } else {
        console.error("Job data is null or undefined.");
    }
}
}

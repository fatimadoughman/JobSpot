import {  Component, OnInit } from '@angular/core';
import { ApplyToJobComponent } from '../apply-to-job/apply-to-job.component';
import { FooterComponent } from '@root/shared/components/footer/footer.component';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CompanyProfileComponent } from '@root/pages/job-seeker/components/browse-companies/components/company profile/company-profile/company-profile.component';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ApllyToJobFormGroupService } from '../../form-groups/apply-to-job-form-group.service';



@Component({
  selector: 'app-job-description',
  templateUrl: './job-description.component.html',
  styleUrls: ['./job-description.component.scss'],
  standalone:true,
  imports:[ApplyToJobComponent,FooterComponent,MatDividerModule,MatIconModule,DialogModule,ButtonModule,CompanyProfileComponent],
})
export class JobDescriptionComponent implements OnInit {
  company:boolean=true
  jobDescription: any;
  userId: string | null = null;
  constructor(private router: Router,private apply:ApllyToJobFormGroupService,private route: ActivatedRoute) { }

  visible: boolean = false;
  applybtn(){
    this.jobDescription = this.apply.fetchJobDescriptionFromFirestore(this.userId)
      this.visible = true;
  }

  ngOnInit(): void {
    const targetElement = document.getElementById('job-description')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
        this.route.paramMap.subscribe((params: ParamMap) => {
          const jobData = params.get('data');
          console.log(jobData);

              this.jobDescription = JSON.parse(jobData);
             console.log(this.jobDescription)

          // Now you can use jobId to fetch data or perform other operations
        });


  }

  onValueChange(value: boolean) {
    this.visible = value;
  }

  toCompanyProfile() {
    this.router.navigate([`${ApplicationRoutes.CompanyProfile}`]);
  }

  }




import { Component, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { LanguageComponent } from '../language/language.component';
import { RecentexpComponent } from '../recentexp/recentexp.component';
import { CertificateComponent } from '../certificate/certificate.component';
import { SkillsComponent } from '../skills/skills.component';
import { EducationComponent } from '../education/education.component';



@Component({
  selector: 'app-qualification',
  templateUrl: './qualification.component.html',
  styleUrls: ['./qualification.component.scss'],
  standalone:true,
  imports:[MatIcon,MatDividerModule,DialogModule,ButtonModule,EducationComponent,SkillsComponent,CertificateComponent,RecentexpComponent,LanguageComponent]
})

export class QualificationComponent implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {
    const targetElement = document.getElementById('qualifications')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
  }

  returntoprofile(){
    this.router.navigate([`${ApplicationRoutes.JobSeekerProfile}`]);
  }

visible: boolean = false;

showDialog() {

this.visible=true;

  }

}






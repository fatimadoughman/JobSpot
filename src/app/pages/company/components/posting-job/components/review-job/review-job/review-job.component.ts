import { Component, OnInit } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import {MatStepperModule} from '@angular/material/stepper';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { ButtonModule } from 'primeng/button';
import { TimelineModule } from 'primeng/timeline';
@Component({
  selector: 'app-review-job',
  templateUrl: './review-job.component.html',
  styleUrls: ['./review-job.component.scss'],
  standalone:true,
  imports:[MatButtonModule,MatStepperModule,MatIcon,ButtonModule,TimelineModule]
})
export class ReviewJobComponent implements OnInit {
  isEditMode: boolean = false

  constructor(private router:Router) { }

  ngOnInit() {
  }

  onClickEdit() {
    this.isEditMode = true;
  }

  onClickCancel() {
    this.isEditMode = false;
  }

  skills: { skill: string }[] = [
    {
      skill: "Design software proficiency"
    },
    {
      skill: "Design principles mastery"
    },
    {
      skill: "Communication, collaboration"
    },
    {
      skill: "Adaptability, creativity"
    }
  ];

  res: { resp: string }[] = [
    {
      resp: "Design software proficiency"
    },
    {
      resp: "Design principles mastery"
    },
    {
      resp: "Communication, collaboration"
    },
    {
      resp: "Adaptability, creativity"
    }
  ];
  onClickSave() {
      this.router.navigate([`${ApplicationRoutes.PostedJobs}`]);

  }
  
  }


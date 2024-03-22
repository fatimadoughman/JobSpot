import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { QuestionsJobSeekerComponent } from './components/questions-job-seeker/questions-job-seeker.component';
import { LocationJobSeekerComponent } from './components/location-job-seeker/location-job-seeker.component';
import { MinimumPayComponent } from './components/minimum-pay/minimum-pay.component';
import { DesiredJobComponent } from './components/desired-job/desired-job.component';

const routes: Routes = [
  {
    path: ApplicationRoutes.Empty,
    component: QuestionsJobSeekerComponent,
    children:[
      {
        path: ApplicationRoutes.LocationJobSeeker,
        component: LocationJobSeekerComponent
      },
      {
        path: ApplicationRoutes.MinimumPay,
        component: MinimumPayComponent
      },
      {
        path: ApplicationRoutes.DesiredJob,
        component: DesiredJobComponent
      }
    ]
  }]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule,
    RouterModule.forChild(routes),
    QuestionsJobSeekerComponent
  ]
})
export class QuestionsJobSeekerModule { }

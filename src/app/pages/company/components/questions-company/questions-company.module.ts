import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { QuestionsCompanyComponent } from './components/questions-company/questions-company.component';
import { AboutCompanyComponent } from './components/about-company/about-company.component';
import { PayAndBenefitsComponent } from './components/pay-and-benefits/pay-and-benefits.component';
import { AdditionalCompensationComponent } from './components/additional-compensation/additional-compensation.component';

const routes: Routes = [
  {
    path: ApplicationRoutes.Empty,
    component: QuestionsCompanyComponent,
    children:[
      {
        path: ApplicationRoutes.AboutCompany,
        component: AboutCompanyComponent
      },
      {
        path: ApplicationRoutes.PayAndBenefits,
        component: PayAndBenefitsComponent
      },
      {
        path: ApplicationRoutes.AdditionalCompensation,
        component: AdditionalCompensationComponent
      }
    ]
  }]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule,
    RouterModule.forChild(routes),
    QuestionsCompanyComponent
  ]
})
export class QuestionsCompanyModule { }

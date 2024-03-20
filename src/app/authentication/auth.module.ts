import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthComponent } from './components/auth/auth.component';
import { RouterModule, Routes } from '@angular/router';
import { ApplicationRoutes } from '../shared/models/enums/application-routes.enum';
import { LoginComponent } from './components/login/login.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';

const routes: Routes = [
  {
    path: ApplicationRoutes.Empty,
    component: AuthComponent,
    children:[
      {
        path: ApplicationRoutes.Login,
        component: LoginComponent
      },
      {
        path: ApplicationRoutes.SignUp,
        component: SignUpComponent
      }
    ]
  }]

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    RouterModule.forChild(routes),
    AuthComponent
  ]
})
export class AuthModule { }

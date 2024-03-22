import { Routes } from '@angular/router';
import { ApplicationRoutes } from './shared/models/enums/application-routes.enum';
import { LayoutComponent } from './layout/components/layout/layout.component';

export const routes: Routes = [
    {
        path: ApplicationRoutes.Empty,
        component: LayoutComponent,
        children: [
            {
                path: ApplicationRoutes.Empty,
                loadChildren: () => import('./landing/landing.module'
                ).then(mod => mod.LandingModule)
            },
            {
                path: ApplicationRoutes.FindJobs,
                loadComponent: () => import('./pages/job-seeker/components/find-jobs/components/find-jobs/find-jobs.component'
                ).then(mod => mod.FindJobsComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.BrowseCompanies,
                loadComponent: () => import('./pages/job-seeker/components/browse-companies/components/browse-companies/browse-companies.component'
                ).then(mod => mod.BrowseCompaniesComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.QuestionsJobSeeker,
                loadChildren: () => import('./pages/job-seeker/components/questions-job-seeker/questions-job-seeker.module'
                ).then(mod => mod.QuestionsJobSeekerModule),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.QuestionsCompany,
                loadChildren: () => import('./pages/company/components/questions-company/questions-company.module'
                ).then(mod => mod.QuestionsCompanyModule),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
        ]
    },
    {
        path: ApplicationRoutes.Auth,
        loadChildren: () => import('./authentication/auth.module'
        ).then(mod => mod.AuthModule)
    }
    
];

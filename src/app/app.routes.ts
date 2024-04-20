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
                loadComponent: () => import('./landing/landing/landing.component'
                ).then(mod => mod.LandingComponent)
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
              path: ApplicationRoutes.EmployeeProfile,
              loadComponent: () => import('./pages/job-seeker/employee-profile/employee-profile/employee-profile.component'
              ).then(mod => mod.EmployeeProfileComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.EmployeeEditProfile,
              loadComponent: () => import('./pages/job-seeker/employee-profile/employee-edit-profilee/employee-edit-profile/employee-edit-profile.component'
              ).then(mod => mod.EmployeeEditProfileComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.Qualification,
              loadComponent: () => import('./pages/job-seeker/employee-profile//employee-edit-profilee/qualification/qualification.component'
              ).then(mod => mod.QualificationComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.JobPreference,
              loadComponent: () => import('./pages/job-seeker/employee-profile//employee-edit-profilee/job-preference/job-preference.component'
              ).then(mod => mod.JobPreferenceComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.JobDescription,
              loadComponent: () => import('./pages/job-seeker/components/find-jobs/components/job-description/components/job-description/job-description.component'
              ).then(mod => mod.JobDescriptionComponent),
              children: [
               {
                   path: ApplicationRoutes.ApplyToJob,
                   loadComponent: () => import('./pages/job-seeker/components/find-jobs/components/job-description/components/apply-to-job/apply-to-job.component'
                    ).then(mod => mod.ApplyToJobComponent)
               },]
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },

          },

            {
                path: ApplicationRoutes.LocationJobSeeker,
                loadComponent: () => import('./pages/job-seeker/components/questions-job-seeker/components/location-job-seeker/location-job-seeker.component'
                ).then(mod => mod.LocationJobSeekerComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.MinimumPay,
                loadComponent: () => import('./pages/job-seeker/components/questions-job-seeker/components/minimum-pay/minimum-pay.component'
                ).then(mod => mod.MinimumPayComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.DesiredJob,
                loadComponent: () => import('./pages/job-seeker/components/questions-job-seeker/components/desired-job/desired-job.component'
                ).then(mod => mod.DesiredJobComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.AboutCompany,
                loadComponent: () => import('./pages/company/components/questions-company/components/about-company/about-company.component'
                ).then(mod => mod.AboutCompanyComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.PayAndBenefits,
                loadComponent: () => import('./pages/company/components/questions-company/components/pay-and-benefits/pay-and-benefits.component'
                ).then(mod => mod.PayAndBenefitsComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.AdditionalInfo,
                loadComponent: () => import('./pages/company/components/questions-company/components/additional-info/additional-info.component'
                ).then(mod => mod.AdditionalInfoComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
                path: ApplicationRoutes.OnlinePresence,
                loadComponent: () => import('./pages/company/components/questions-company/components/online-presence/online-presence.component'
                ).then(mod => mod.OnlinePresenceComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },

        ]

    },
    {
        path: ApplicationRoutes.SignUp,
        loadComponent: () => import('./authentication/components/sign-up/sign-up.component'
        ).then(mod => mod.SignUpComponent)
    },
    {
        path: ApplicationRoutes.Login,
        loadComponent: () => import('./authentication/components/login/login.component'
        ).then(mod => mod.LoginComponent)
    },
];

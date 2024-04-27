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
                path: ApplicationRoutes.CompanyProfile,
                loadComponent: () => import('./pages/job-seeker/components/browse-companies/components/company profile/company-profile/company-profile.component'
                ).then(mod => mod.CompanyProfileComponent)
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
            },
            {
              path: ApplicationRoutes.JobseekerProfile,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-profile/jobseeker-profile.component'
              ).then(mod => mod.jobseekerProfileComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.JobseekerEditProfile,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/jobseeker-edit-profile/jobseeker-edit-profile.component'
              ).then(mod => mod.jobseekerEditProfileComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.Qualification,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile//jobseeker-edit-profilee/qualification/qualification.component'
              ).then(mod => mod.QualificationComponent),
               // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
              children: [
                {
                  path: ApplicationRoutes.Education,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/qualification/education/education.component'
                     ).then(mod => mod.EducationComponent)
                },
                {
                  path: ApplicationRoutes.Skills,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/qualification/skills/skills.component'
                     ).then(mod => mod.SkillsComponent)
                },
                {
                  path: ApplicationRoutes.Certificate,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/qualification/certificate/certificate.component'
                     ).then(mod => mod.CertificateComponent)
                },
                {
                  path: ApplicationRoutes.Recent,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/qualification/recentexp/recentexp.component'
                     ).then(mod => mod.RecentexpComponent)
                },
                {
                  path: ApplicationRoutes.Language,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/qualification/language/language.component'
                     ).then(mod => mod.LanguageComponent)
                }, ]

            },

            {
              path: ApplicationRoutes.JobPreference,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/job-preference/jobpreference.component'
              ).then(mod => mod.JobPreferenceComponent),
              children: [
                {
                  path: ApplicationRoutes.JobType,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/job-preference/jobtypes/jobtypes.component'
                     ).then(mod => mod.jobtypesComponent)
                },
                {
                  path: ApplicationRoutes.Jobtitle,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/job-preference/jobtitles/jobtitles.component'
                     ).then(mod => mod.jobtitlesComponent)
                },
                {
                  path: ApplicationRoutes.Minimum,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/qualification/certificate/certificate.component'
                     ).then(mod => mod.CertificateComponent)
                },
                {
                  path: ApplicationRoutes.Schedule,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/job-preference/schedule/schedule.component'
                     ).then(mod => mod.scheduleComponent)
                },
                {
                  path: ApplicationRoutes.MinimumPay,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/jobseeker-edit-profilee/job-preference/minpay/minpay.component'
                     ).then(mod => mod.MinpayComponent)
                }, ]

              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.HideJob,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile//jobseeker-edit-profilee/hide-job/hide-job.component'
              ).then(mod => mod.HideJobComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.ReadyToWork,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile//jobseeker-edit-profilee/ready-to-work/ready-to-work.component'
              ).then(mod => mod.ReadyToWorkComponent),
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
            {
              path: ApplicationRoutes.FirstTemplate,
              loadComponent: () => import('./pages/resume-templates/first-template/first-template.component'
              ).then(mod => mod.FirstTemplateComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.SecondTemplate,
              loadComponent: () => import('./pages/resume-templates/second-template/second-template.component'
              ).then(mod => mod.SecondTemplateComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.ThirdTemplate,
              loadComponent: () => import('./pages/resume-templates/third-template/third-template.component'
              ).then(mod => mod.ThirdTemplateComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
                path: ApplicationRoutes.HelpCenter,
                loadComponent: () => import('./pages/help center/help-center-home-page/help-center-home-page.component'
                ).then(mod => mod.HelpCenterHomePageComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {    
                path: ApplicationRoutes.Settings,
                loadComponent: () => import('./pages/settings/components/settings/settings.component'
                ).then(mod => mod.SettingsComponent),
                children: [
                    {
                        path: ApplicationRoutes.AccountSettings,
                        loadComponent: () => import('./pages/settings/components/account-settings/account-settings.component'
                        ).then(mod => mod.AccountSettingsComponent)
                    },
                    {
                        path: ApplicationRoutes.PrivacySettings,
                        loadComponent: () => import('./pages/settings/components/private-settings/private-settings.component'
                        ).then(mod => mod.PrivateSettingsComponent),
                        // canActivate: [AuthenticationGuard],
                        // data: {
                        //     permission: Permission.CanAccessServicesManagement
                        // },
                    },]
              },
        ]
    },
              path: ApplicationRoutes.Settings,
              loadComponent: () => import('./pages/settings/components/settings/settings.component'
            ).then(mod => mod.SettingsComponent),
              children: [
                  {
                      path: ApplicationRoutes.AccountSettings,
                      loadComponent: () => import('./pages/settings/components/account-settings/account-settings.component'
                      ).then(mod => mod.AccountSettingsComponent)
                  },
                  {
                      path: ApplicationRoutes.PrivacySettings,
                      loadComponent: () => import('./pages/settings/components/private-settings/private-settings.component'
                      ).then(mod => mod.PrivateSettingsComponent),
                      // canActivate: [AuthenticationGuard],
                      // data: {
                      //     permission: Permission.CanAccessServicesManagement
                      // },
                  },]
                },


]},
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

import { Routes } from '@angular/router';
import { ApplicationRoutes } from './shared/models/enums/application-routes.enum';
import { LayoutComponent } from './layout/components/layout/layout.component';
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyC8YUvgXJzT-ZZyqqojHQX8leXs1KBHRLM",
  authDomain: "jobspot-ca3ef.firebaseapp.com",
  projectId: "jobspot-ca3ef",
  storageBucket: "jobspot-ca3ef.appspot.com",
  messagingSenderId: "957798683367",
  appId: "1:957798683367:web:bb11ae288393de09be0842",
  measurementId: "G-EWR481ZR5L"
};

initializeApp(firebaseConfig);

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
              path: ApplicationRoutes.message,
              loadComponent: () => import('./pages/communication/Chatting/Chatting.component'
              ).then(mod => mod.ChattingComponent)
          },
          {
            path: ApplicationRoutes.sendmessage,
            loadComponent: () => import('./pages/communication/messagebox/messagebox.component'
            ).then(mod => mod.MessageboxComponent)
        },
        {
          path: ApplicationRoutes.chat,
          loadComponent: () => import('./pages/communication/Chat/Chat.component'
          ).then(mod => mod.ChatComponent)
      },
        {
          path: ApplicationRoutes.empty,
          loadComponent: () => import('./pages/communication/Empty/Empty.component'
          ).then(mod => mod.EmptyComponent)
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
              path: ApplicationRoutes.JobSeekerProfile,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/jobseeker-profile/jobseeker-profile/jobseeker-profile.component'
              ).then(mod => mod.jobseekerProfileComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.JobSeekerEditProfile,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/contact-info/jobseeker-edit-profile/jobseeker-edit-profile.component'
              ).then(mod => mod.jobseekerEditProfileComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.Qualification,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/qualifications/components/qualification/qualification.component'
              ).then(mod => mod.QualificationComponent),
               // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
              children: [
                {
                  path: ApplicationRoutes.Education,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/qualifications/components/education/education.component'
                     ).then(mod => mod.EducationComponent)
                },
                {
                  path: ApplicationRoutes.Skills,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/qualifications/components/skills/skills.component'
                     ).then(mod => mod.SkillsComponent)
                },
                {
                  path: ApplicationRoutes.Certificate,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/qualifications/components/certificate/certificate.component'
                     ).then(mod => mod.CertificateComponent)
                },
                {
                  path: ApplicationRoutes.Recent,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/qualifications/components/recentexp/recentexp.component'
                     ).then(mod => mod.RecentexpComponent)
                },
                {
                  path: ApplicationRoutes.Language,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/qualifications/components/language/language.component'
                     ).then(mod => mod.LanguageComponent)
                }, ]

            },

            {
              path: ApplicationRoutes.JobPreference,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/job-preference/components/job-preference/jobpreference.component'
              ).then(mod => mod.JobPreferenceComponent),
              children: [
                {
                  path: ApplicationRoutes.JobType,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/job-preference/components/jobtypes/jobtypes.component'
                     ).then(mod => mod.jobtypesComponent)
                },
                {
                  path: ApplicationRoutes.Jobtitle,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/job-preference/components/jobtitles/jobtitles.component'
                     ).then(mod => mod.jobtitlesComponent)
                },
                {
                  path: ApplicationRoutes.Schedule,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/job-preference/components/schedule/schedule.component'
                     ).then(mod => mod.scheduleComponent)
                },
                {
                  path: ApplicationRoutes.Minimum,
                    loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/job-preference/components/minpay/minpay.component'
                     ).then(mod => mod.MinpayComponent)
                }, ]

              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.HideJob,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/hide-job/hide-job.component'
              ).then(mod => mod.HideJobComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.ReadyToWork,
              loadComponent: () => import('./pages/job-seeker/jobseeker-profile/components/ready-to-work/ready-to-work/ready-to-work.component'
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
              path: ApplicationRoutes.ChooseTemplate,
              loadComponent: () => import('./pages/resume-templates/components/choose-template/choose-template.component'
              ).then(mod => mod.ChooseTemplateComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.FirstTemplate,
              loadComponent: () => import('./pages/resume-templates/components/first-template/first-template.component'
              ).then(mod => mod.FirstTemplateComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.SecondTemplate,
              loadComponent: () => import('./pages/resume-templates/components/second-template/second-template.component'
              ).then(mod => mod.SecondTemplateComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
            {
              path: ApplicationRoutes.ThirdTemplate,
              loadComponent: () => import('./pages/resume-templates/components/third-template/third-template.component'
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
                path: ApplicationRoutes.DescribeJob,
                loadComponent: () => import('./pages/company/components/posting-job/components/describe-job/describe-job.component'
                ).then(mod => mod.DescribeJobComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {
                path: ApplicationRoutes.BasicInfo,
                loadComponent: () => import('./pages/company/components/posting-job/components/basic-info/basic-info.component'
                ).then(mod => mod.BasicInfoComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {
                path: ApplicationRoutes.IncludeDetail,
                loadComponent: () => import('./pages/company/components/posting-job/components/include-details/include-details.component'
                ).then(mod => mod.IncludeDetailsComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {
                path: ApplicationRoutes.Compensation,
                loadComponent: () => import('./pages/company/components/posting-job/components/addcompensation/addcompensation.component'
                ).then(mod => mod.AddcompensationComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {
                path: ApplicationRoutes.PostedJobs,
                loadComponent: () => import('./pages/company/components/posted-jobs/posted-jobs/posted-jobs.component'
                ).then(mod => mod.PostedJobsComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },{
              path: ApplicationRoutes.ReviewJob,
              loadComponent: () => import('./pages/company/components/posting-job/components/review-job/review-job/review-job.component'
              ).then(mod => mod.ReviewJobComponent),
              // canActivate: [AuthenticationGuard],
              // data: {
              //     permission: Permission.CanAccessServicesManagement
              // },
            },
              {
                path: ApplicationRoutes.Candidates,
                loadComponent: () => import('./pages/company/components/candidates/candidates/candidates.component'
                ).then(mod => mod.CandidatesComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {
                path: ApplicationRoutes.EmployerProfile,
                loadComponent: () => import('./pages/company/components/employer-profile/components/employer-profile/employer-profile.component'
                ).then(mod => mod.EmployerProfileComponent),
                // canActivate: [AuthenticationGuard],
                // data: {
                //     permission: Permission.CanAccessServicesManagement
                // },
              },
              {
                path: ApplicationRoutes.EmployerEditProfile,
                loadComponent: () => import('./pages/company/components/employer-profile/components/employer-edit-profile/employer-edit-profile.component'
                ).then(mod => mod.EmployerEditProfileComponent),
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

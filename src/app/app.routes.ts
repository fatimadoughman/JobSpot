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
            }
        ]
    },
    {
        path: ApplicationRoutes.Auth,
        loadChildren: () => import('./authentication/auth.module'
        ).then(mod => mod.AuthModule)
    },
    
];

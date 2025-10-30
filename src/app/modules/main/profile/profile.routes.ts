import { Routes } from '@angular/router';
import { ProfileComponent } from './profile.component';
import { NotificationComponent } from './notification/notification.component';
import { HomeComponent } from './home/home.component';
import { SupportComponent } from './support/support.component';

export const profileRoutes: Routes = [
  {
    path: '',
    component: ProfileComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component:HomeComponent,
      },
      {
        path: 'notifications',
        data: { title: 'Push notification' },
        component:NotificationComponent,
      },
      {
        path: 'support',
        data: { title: 'Support Information' },
        component:SupportComponent,
      },
    ],
  },
];

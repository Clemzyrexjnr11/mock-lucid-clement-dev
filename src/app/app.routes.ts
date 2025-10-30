import { Routes } from '@angular/router';
import { ErrorComponent } from './error/error.component';
import { LoginComponent } from './login/login.component';
import { authRoutes } from './modules/auth/auth.routes';
export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },

    {
        path:'login',
        component:LoginComponent,
        data:{title:'login page'}
    },
    {
        path:'app',
        loadChildren:()=>import('./modules/main/main.routes').then((m)=> m.mainRoutes),
    },
   {
    path:'auth',
    loadChildren:()=>import('./modules/auth/auth.routes').then((m)=>m.authRoutes),
   },
    {
        path:'**',
        redirectTo:'error',
        pathMatch:'full'
    },
    {
        path:'error',
        data:{title:'error'},
        component:ErrorComponent
    }
];

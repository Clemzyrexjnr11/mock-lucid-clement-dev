import { Routes } from "@angular/router";

export const authRoutes:Routes = [
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'forgot-password',
        loadChildren:()=>import('./forgot-password/forgot-password.routes').then((m)=> m.forgotPasswordRoutes),
    }
]
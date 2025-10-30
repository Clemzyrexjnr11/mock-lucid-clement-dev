import { Routes } from "@angular/router";
import { EnterUsernameComponent } from "./enter-username/enter-username.component";
import { OtpComponent } from "./otp/otp.component";
import { CreatePasswordComponent } from "./create-password/create-password.component";

export const forgotPasswordRoutes:Routes = [
  {
    path:'',
    redirectTo:'enter-username',
    pathMatch:'full'
  },
  {
    path:'enter-username',
    component:EnterUsernameComponent,
    data:{title:'enter username'}
  },
  {
    path:'validate-otp',
    component:OtpComponent,
    data:{title:'validate otp'}
  },
  {
    path:'create-password',
    component:CreatePasswordComponent,
    data:{title:'create new password'}
  }
]
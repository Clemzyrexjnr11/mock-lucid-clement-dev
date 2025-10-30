import { Routes } from "@angular/router";
import { MainComponent } from "./main.component";
import { authGuard } from "../core/guards/auth.guard";

export const mainRoutes : Routes = [
    {
        path:'',
        component:MainComponent,
        data:{title:'clement-dev.org'},
        canActivate:[authGuard],
        children:[
         {
            path:'',
            redirectTo:'dashboard',
            pathMatch:'full'
         },
         {
            path:'dashboard',
            data:{title:'Dashboard'},
            loadChildren:()=>import("./dashboard/dashboard.routes").then((m)=> m.dashboardRoutes),
         },
         {
            path:'accounts',
            data:{title:'Accounts'},
            loadChildren:()=>import("./accounts/accounts.routes").then((m)=> m.accountRoutes),
         },
         {
            path:'approvals',
            data:{title:'Approvals'},
            loadChildren:()=>import("./approvals/approvals.routes").then((m)=> m.approvalRoutes),
         },
         {
            path:'audit-trail',
            data:{title:'AuditTrail'},
            loadChildren:()=>import("./audit-trail/audit-trail.routes").then((m)=> m.auditTrailRoutes),
         },
         {
            path:'employee-payment',
            data:{title:'EmployeePayment'},
            loadChildren:()=>import("./employee-payment/employee-payment.routes").then((m)=> m.employeePymentRoutes),
         },
         {
            path:'profile',
            data:{title:'Profile'},
            loadChildren:()=> import("./profile/profile.routes").then((m)=> m.profileRoutes),
         },
         {
            path:'savings',
            data:{title:'Savings'},
            loadChildren:()=>import("./savings/savings.routes").then((m)=> m.savingsRoutes),
         },
         {
            path:'transfers',
            data:{title:'Transfer'},
            loadChildren:()=>import("./transfer/transfer.routes").then((m)=> m.transferRoutes),
         },
         {
            path:'users-and-roles-mgt',
            data:{title:'Users & Roles'},
            loadChildren:()=>import("./users-and-roles/users-and-roles.routes").then((m)=>m.usersRolesRoutes),
         }
        ]
    },

]
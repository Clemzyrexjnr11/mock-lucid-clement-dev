export interface routeMeta{
    path:string,
    label:string,
    keywords:string[]
}

export const ROUTES:routeMeta[] = [
    {path:'/app/dashboard', label:'Dashboard', keywords:['home', 'main']},
    {path:'/app/transfers', label:'Transfers', keywords:['payment', 'transfer']},
    {path:'/app/accounts', label:'Accounts', keywords:['account', 'statement', 'transactions', 'history']},
    {path:'/app/savings', label:'Savings', keywords:['account', 'savings', 'spendings']},
    {path:'/app/employee-payment', label:'Employee payment', keywords:['payment', 'employee', 'salary']},
    {path:'/app/approvals', label:'Approvals', keywords:['approval', 'pending', 'declined', 'requests']},
    {path:'/app/users-and-roles-mgt', label:'User & Role management', keywords:['admin', 'users', 'roles', 'permissions', 'access']},
    {path:'/app/profile', label:'Profile', keywords:['account', 'user', 'change password', 'personal information', 'permission', 'beneficiaries', 'device', 'notification', 'referrals']},
    {path:'/app/audit-trail', label:'Audit trail', keywords:['logs', 'tracking', 'audit']},

]
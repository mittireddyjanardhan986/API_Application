import { Routes } from '@angular/router';
import { GetUsers } from './get-users/get-users';
import { CreateUserComponent } from './create-user-component/create-user-component';
import { LoginComponent } from './login-component/login-component';
import { authGuardGuard } from './guards/auth-guard-guard';
import { roleGuardGuard } from './guards/role-guard-guard';

export const routes: Routes = [
    {path:'user',component:GetUsers,canActivate: [authGuardGuard,roleGuardGuard],data:{Role:['Admin','User']}},
    {path:'createuser',component:CreateUserComponent,canActivate: [authGuardGuard,roleGuardGuard],data:{Role:['Admin']}},
    {path:'login1',component:LoginComponent},
    {path:'logout',redirectTo: '/login1'},
    { path: '', redirectTo: '/login1', pathMatch: 'full' }
];

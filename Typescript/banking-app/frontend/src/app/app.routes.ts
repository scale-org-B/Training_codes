import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component/dashboard';
import { TransactionComponent } from './transaction/transaction';
import { FundTransferComponent } from './fund-transfer/fund-transfer';
import { LoginFormComponent } from './login-form/login-form';
import { authGuard } from './guards/auth-guard';
import { RegisterComponent } from './register/register';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginFormComponent },
  
  { path: 'register', component: RegisterComponent },


  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'transactions',
    component: TransactionComponent,
    canActivate: [authGuard]
  },

  {
    path: 'fund-transfer',
    component: FundTransferComponent,
    canActivate: [authGuard]
  }
];
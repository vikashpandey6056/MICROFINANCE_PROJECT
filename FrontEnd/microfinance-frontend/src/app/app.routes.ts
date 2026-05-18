import { Routes } from '@angular/router';

import { CompanyDashboard } from './public/company-dashboard/company-dashboard';
import { BranchComponent } from './public/branch-component/branch-component';
import { ContactComponent } from './public/contact-component/contact-component';

import { LoginComponent } from './auth/login-component/login-component';

import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';

import { AgentDashboard } from './agent/agent-dashboard/agent-dashboard';

import { CustomerDashboard} from './customer/customer-dashboard/customer-dashboard';

import { ManagerDashboard} from './manager/manager-dashboard/manager-dashboard';



export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'company-dashboard', component: CompanyDashboard },
  { path: 'branches', component: BranchComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'agent-dashboard', component: AgentDashboard },
  { path: 'admin-dashboard', component: AdminDashboard },
  { path: 'customer-dashboard', component: CustomerDashboard },
  { path: 'manager-dashboard', component: ManagerDashboard }
];

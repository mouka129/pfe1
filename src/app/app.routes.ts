import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { VerifyComponent } from './verify.component';
import { DashboardComponent } from './dashboard.component';
import { CvAtsComponent } from './cv-ats.component';
import { AdminComponent } from './admin.component';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { StudentListComponent } from './student-list.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'verify', component: VerifyComponent },
  { path: 'dashboard', component: DashboardComponent },
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'students', component: StudentListComponent }
      // other children can be added here (companies, formations, etc.)
    ]
  },
  { path: 'cv-ats', component: CvAtsComponent },
];

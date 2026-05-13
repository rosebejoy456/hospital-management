import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./modules/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'app',
    loadComponent: () => import('./layout/shell/shell.component').then(m => m.ShellComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./modules/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'patients',
        loadComponent: () => import('./modules/patients/patients.component').then(m => m.PatientsComponent)
      },
      {
        path: 'doctors',
        loadComponent: () => import('./modules/doctors/doctors.component').then(m => m.DoctorsComponent)
      },
      {
        path: 'staff',
        loadComponent: () => import('./modules/staff/staff.component').then(m => m.StaffComponent)
      },
      {
        path: 'appointments',
        loadComponent: () => import('./modules/appointments/appointments.component').then(m => m.AppointmentsComponent)
      },
      {
        path: 'operations',
        loadComponent: () => import('./modules/operations/operations.component').then(m => m.OperationsComponent)
      },
      {
        path: 'pharmacy',
        loadComponent: () => import('./modules/pharmacy/pharmacy.component').then(m => m.PharmacyComponent)
      },
      {
        path: 'laboratory',
        loadComponent: () => import('./modules/laboratory/laboratory.component').then(m => m.LaboratoryComponent)
      },
      {
        path: 'billing',
        loadComponent: () => import('./modules/billing/billing.component').then(m => m.BillingComponent)
      },
      {
        path: 'settings',
        loadComponent: () => import('./modules/settings/settings.component').then(m => m.SettingsComponent)
      }
    ]
  },
  { path: '**', redirectTo: '/login' }
];

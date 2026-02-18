// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AppShellComponent } from './app-shell/app-shell.component';
import { LoginPageComponent } from './features/auth/login-page/login-page.component';

export const routes: Routes = [
  // 🔹 First: redirect root to /login
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },

  // 🔹 Login lives OUTSIDE the shell
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login-page/login-page.component').then((m) => m.LoginPageComponent),
  },

  // 🔹 Everything after login is inside AppShell
  {
    path: '',
    component: AppShellComponent,
    children: [
      {
        path: 'personal',
        // loadChildren: () =>
        //   import('./features/personal/personal.route').then((m) => m.PERSONAL_ROUTES),
        loadComponent: () =>
            import('./shared/components/under-developemt/under-developemt.component')
              .then(m => m.UnderDevelopemtComponent),
              data: {
                  title: 'Personal',
                  subtitle: 'Personal settings module is under development',
                },
      },
      {
        path: 'report',
        // loadChildren: () =>
        //   import('./features/personal/personal.route').then((m) => m.PERSONAL_ROUTES),
        loadComponent: () =>
            import('./shared/components/under-developemt/under-developemt.component')
              .then(m => m.UnderDevelopemtComponent),
              data: {
                  title: 'Report',
                  subtitle: 'Report module is under development',
                },
      },
      {
        path: 'settings',
        // loadChildren: () =>
        //   import('./features/personal/personal.route').then((m) => m.PERSONAL_ROUTES),
        loadComponent: () =>
            import('./shared/components/under-developemt/under-developemt.component')
              .then(m => m.UnderDevelopemtComponent),
              data: {
                  title: 'Settings',
                  subtitle: 'Settings module is under development',
                },
      },
      {
        path: 'account',
        loadChildren: () =>
          import('./features/accounts/account.route').then((m) => m.ACCOUNTS_ROUTES),
      },
      {
        path: 'financial',
        loadChildren: () =>
          import('./features/finance/finance.routes').then((m) => m.FINANCE_ROUTES),
      },

      {
        path: '**',
        redirectTo: 'personal',
      },
    ],
  },
];

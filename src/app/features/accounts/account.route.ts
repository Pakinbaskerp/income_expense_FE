// src/app/features/personal/personal.routes.ts
import { Routes } from '@angular/router';
import { AccountDetailComponent } from './account-detail/account-detail.component';

export const ACCOUNTS_ROUTES: Routes = [
  {
    path: '',
    component: AccountDetailComponent,
  },
];

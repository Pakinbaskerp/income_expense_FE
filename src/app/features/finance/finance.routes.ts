import { Routes } from '@angular/router';
import { FinancialStatementsComponent } from './financial-statements/financial-statements.component';
import { FinanciaStatementsAccountViewComponent } from './financia-statements-account-view/financia-statements-account-view.component';

export const FINANCE_ROUTES: Routes = [
  {
    path: '',
    component: FinancialStatementsComponent,
  },
  {
    path: 'statement',
    component: FinanciaStatementsAccountViewComponent,
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];

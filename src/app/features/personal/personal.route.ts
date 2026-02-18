import { Routes } from '@angular/router';
import { PersonalPageComponent } from './personal-page/personal-page.component';
import { PersonalPageEditComponent } from './personal-page-edit/personal-page-edit.component';

export const PERSONAL_ROUTES: Routes = [
  // /personal  → PersonalPageComponent
  { path: '', component: PersonalPageComponent },

  // /personal/edit → PersonalPageEditComponent
  { path: 'edit', component: PersonalPageEditComponent },

  // anything else under /personal/** → go back to /personal
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

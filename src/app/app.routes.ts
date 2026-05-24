import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Legal } from './components/legal/legal';
import { Privacy } from './components/privacy/privacy';

export const routes: Routes = [
  { path: '', component: Home, title: 'Airplane Memory Game' },
  { path: 'legal', component: Legal, title: 'Legal Notice' },
  { path: 'privacy', component: Privacy, title: 'Privacy Policy' },
];

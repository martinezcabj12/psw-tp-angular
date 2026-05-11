import { Routes } from '@angular/router';
import {
  Punto1PageComponent,
  Punto2PageComponent,
  Punto3PageComponent,
  ServicePageComponent,
} from './pages';

export const routes: Routes = [
  {
    path: '',
    component: Punto1PageComponent,
  },
  {
    path: 'punto2',
    component: Punto2PageComponent,
  },
  {
    path: 'punto3',
    component: Punto3PageComponent,
  },
  {
    path: 'service',
    component: ServicePageComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];

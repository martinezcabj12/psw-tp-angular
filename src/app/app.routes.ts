import { Routes } from '@angular/router';
import { Punto1PageComponent } from './pages/punto1/punto1.component';
import { Punto2PageComponent } from './pages/punto2/punto2.component';

export const routes: Routes = [
  //Punto 1
  {
    path: '',
    component: Punto1PageComponent,
  },
  {
    path: 'punto2',
    component: Punto2PageComponent,
  },
];

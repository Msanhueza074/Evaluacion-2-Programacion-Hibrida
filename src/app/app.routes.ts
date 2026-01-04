import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent)
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent)
  },
  {
    path: 'gestion-citas',
    loadComponent: () =>
      import('./pages/gestion-citas/gestion-citas.component')
        .then(m => m.GestionCitasComponent)
  },
  {
    path: 'configuraciones',
    loadComponent: () =>
      import('./pages/configuraciones/configuraciones.component')
        .then(m => m.ConfiguracionesComponent)
  }
];

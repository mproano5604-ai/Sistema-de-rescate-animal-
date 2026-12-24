import { Routes } from '@angular/router';

import { Inicio } from './components/inicio/inicio';
import { ReporteAnimal } from './components/reporte-animal/reporte-animal';
import { CasosRescate } from './components/casos-rescate/casos-rescate';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    component: Inicio,
    title: 'Inicio - Adopta una Mascota'
  },
  {
    path: 'reportar',
    component: ReporteAnimal,
    title: 'Reportar un animal'
  },
  {
    path: 'editar/:id',
    component: ReporteAnimal,
    title: 'Editar reporte'
  },
  {
    path: 'rescates',
    component: CasosRescate,
    title: 'Casos de rescate'
  },
  {
    path: '**',
    redirectTo: 'inicio'
  }
];
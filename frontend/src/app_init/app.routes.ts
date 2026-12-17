import { Routes } from '@angular/router';
import {Inicio} from '../modules/zonaCompra/inicio/views/inicio/inicio';
import {Viaje} from '../modules/zonaCompra/pasoapaso/views/viaje/viaje';
import {Dia} from '../modules/zonaCompra/pasoapaso/views/dia/dia';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'pasoapaso/viaje', component: Viaje },
  { path: 'pasoapaso/dia', component: Dia },

  {path: '**', redirectTo: ''},
];

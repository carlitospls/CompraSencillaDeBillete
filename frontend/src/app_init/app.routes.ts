import { Routes } from '@angular/router';
import {Inicio} from '../modules/zonaCompra/inicio/views/inicio/inicio';
import {Viaje} from '../modules/zonaCompra/pasoapaso/views/viaje/viaje';
import {Dia} from '../modules/zonaCompra/pasoapaso/views/dia/dia';
import {Tren} from '../modules/zonaCompra/pasoapaso/views/tren/tren';
import {Recibirlo} from '../modules/zonaCompra/pasoapaso/views/recibirlo/recibirlo';
import {Confirmar} from '../modules/zonaCompra/pasoapaso/views/confirmar/confirmar';
import {Hablar} from '../modules/zonaCompra/hablar/views/hablar/hablar';
import {Escribir} from '../modules/zonaCompra/escribir/views/escribir/escribir';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'pasoapaso/viaje', component: Viaje },
  { path: 'pasoapaso/dia', component: Dia },
  { path: 'pasoapaso/tren', component: Tren },
  { path: 'pasoapaso/recibirlo', component: Recibirlo},
  { path: 'pasoapaso/confirmar', component: Confirmar},
  { path: 'hablar', component: Hablar},
  { path: 'escribir', component: Escribir},

  {path: '**', redirectTo: ''},
];

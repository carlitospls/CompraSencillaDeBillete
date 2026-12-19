import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {StateGlobalService} from '../../../../_shared_/controllers/services/state-global-service';
import {Billete} from '../../../../_shared_/views/billete/billete';

@Component({
  imports: [
    RouterLink,
    Billete
  ],
  selector: 'app-viaje',
  templateUrl: './viaje.html',
})

export class Viaje {
  private _stateGlobalSvc = inject(StateGlobalService);

  compra = this._stateGlobalSvc.GetCompra();

  estaciones = ['Alcalá de Henares', 'Madrid', 'Toledo', 'Torrejón de Ardoz'];

  ElegirOrigen(estacion: string) {
    this._stateGlobalSvc.SetCompra({ origen: estacion });
  }
  ElegirDestino(estacion: string) {
    this._stateGlobalSvc.SetCompra({ destino: estacion });
  }

}

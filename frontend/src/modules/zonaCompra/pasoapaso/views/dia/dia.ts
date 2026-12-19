import {Component, inject} from '@angular/core';
import {RouterLink} from "@angular/router";
import {StateGlobalService} from '../../../../_shared_/controllers/services/state-global-service';
import {Billete} from '../../../../_shared_/views/billete/billete';

@Component({
  imports: [
    RouterLink,
    Billete
  ],
  selector: 'app-dia',
  templateUrl: './dia.html',
})
export class Dia {

  private _stateGlobalSvc = inject(StateGlobalService);

  compra = this._stateGlobalSvc.GetCompra();


  ElegirDia(dia: string) {
    this._stateGlobalSvc.SetCompra({ dia: dia });
  }

}

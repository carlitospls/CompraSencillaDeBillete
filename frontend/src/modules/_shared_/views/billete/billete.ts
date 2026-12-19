import {Component, inject} from '@angular/core';
import {StateGlobalService} from '../../controllers/services/state-global-service';

@Component({
  imports: [],
  selector: 'app-billete',
  templateUrl: './billete.html',
})
export class Billete {
  compra = inject(StateGlobalService).GetCompra();

}

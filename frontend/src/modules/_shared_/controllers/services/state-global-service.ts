import {Service, signal} from '@angular/core';
import ICompra from '../../models/ICompra';

const compraVacia: ICompra = {
  origen: '',
  destino: '',
  dia: '',
  tren: '',
  precio: 0
};

@Service()
export class StateGlobalService {
  private _compra = signal<ICompra>(compraVacia);

  GetCompra(){
    return this._compra.asReadonly();
  }
  SetCompra(datos: Partial<ICompra>): void {
    this._compra.update((actual) => ({ ...actual, ...datos }));
  }
  ClearCompra(): void {
    this._compra.set(compraVacia);
  }
}

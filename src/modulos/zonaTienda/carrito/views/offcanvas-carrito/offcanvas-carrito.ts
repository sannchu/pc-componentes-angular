import { Component, effect, inject, signal } from '@angular/core';

import ICarrito from '../../models/ICarrito';
import { MiniProductoOffCanvas } from './mini-producto-off-canvas/mini-producto-off-canvas';
import { StateGlobalService } from '../../../../_shared_/controllers/services/state-global-service';
@Component({
  imports: [MiniProductoOffCanvas],
  selector: 'app-offcanvas-carrito',
  styleUrl: './offcanvas-carrito.css',
  templateUrl: './offcanvas-carrito.html',
})
export class OffcanvasCarrito {
  private _stateGlobalService=inject(StateGlobalService);

  carrito=this._stateGlobalService.GetCarrito();

  constructor(){
    effect(
      ()=> {
        console.log('valor de la cesta actualmente...', this.carrito());
      }
    )
  }
}

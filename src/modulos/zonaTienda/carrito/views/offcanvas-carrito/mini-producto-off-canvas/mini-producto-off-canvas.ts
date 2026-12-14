import { Component, inject, input } from '@angular/core';
import IProducto from '../../../../_shared_/models/IProducto';
import { StateGlobalService } from '../../../../../_shared_/controllers/services/state-global-service';

@Component({
  imports: [],
  selector: 'app-mini-producto-off-canvas',
  styleUrl: './mini-producto-off-canvas.css',
  templateUrl: './mini-producto-off-canvas.html',
})
export class MiniProductoOffCanvas {

  private _stateGlobalService=inject(StateGlobalService);

  producto=input.required<IProducto>()
  cantidad=input.required<number>()

  EliminarProducto() {
    // Lógica para eliminar el producto del carrito
    this._stateGlobalService.SetCarrito('eliminar', { producto: this.producto(), cantidad: this.cantidad() })
  }

}

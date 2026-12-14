import { Component, Input, computed, signal, InputSignal, input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SesionButton } from './sesion-button/sesion-button';
import { OffCanvasCats } from '../../../../categorias/views/1_off-canvas-cats/off-canvas-cats';
import ICliente from '../../../../../zonaCliente/_shared_/models/Cliente';
import ICategoria from '../../../../categorias/models/ICategoria';
import { WritableSignal } from '@angular/core';
import { StateGlobalService } from '../../../../../_shared_/controllers/services/state-global-service';

@Component({
  imports: [SesionButton, OffCanvasCats],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private _router=inject(Router);
  private _stateGlobalSvc=inject(StateGlobalService);

  cliente=this._stateGlobalSvc.GetCliente();
  sesionIniciada=computed<boolean>(()=>this.cliente()!==null);
  cantidadItems=computed<number>( ()=> {
      const _carrito = this._stateGlobalSvc.GetCarrito();
      return _carrito().unidadesPedido;
  })
    
  categorias: InputSignal<ICategoria[] | undefined> = input.required<ICategoria[] | undefined>();
  
}


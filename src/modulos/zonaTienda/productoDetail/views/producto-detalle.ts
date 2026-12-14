import { Component, computed, inject, Signal, signal } from '@angular/core';
import { StateGlobalService } from '../../../_shared_/controllers/services/state-global-service';
import { PetNodeService } from '../../../_shared_/controllers/services/pet-node-service';
import IProducto from '../../../zonaTienda/_shared_/models/IProducto';
import { ActivatedRoute } from '@angular/router';

import { toSignal } from '@angular/core/rxjs-interop';
import { NgClass, UpperCasePipe, DatePipe } from '@angular/common';

@Component({
  imports: [NgClass, UpperCasePipe, DatePipe],
  selector: 'app-producto-detalle',
  styleUrl: './producto-detalle.css',
  templateUrl: './producto-detalle.html',
})
export class ProductoDetalle {
  private _activatedRoute = inject(ActivatedRoute);
  private _fetchApiTienda = inject(PetNodeService);
  private _stateGlobalService=inject(StateGlobalService);
  
  imagenSeleccionada = signal(0);
  producto:Signal<IProducto|null>=toSignal(this._fetchApiTienda.GetProductoById(this._activatedRoute.snapshot.paramMap.get('idProducto') ?? ''), { initialValue: null });
  euros=computed( ()=> Math.floor((this.producto()!.descuento.tieneDescuento ? this.producto()!.precio - (this.producto()!.descuento.porcentaje!/100 * this.producto()!.descuento.precioOriginal!) : this.producto()!.precio) ?? 0) )
  clavesEspecificaciones = computed(() => Object.keys(this.producto()!.especificaciones));
  estrellasMedia = computed(() => Math.round(this.producto()!.valoracionMedia ?? 0));

  AgregarAlCarrito() {
    this._stateGlobalService.SetCarrito('agregar', { producto: this.producto()!, cantidad: 1 });
  }


  AbrirPestana(tabId: string) {
    const tab = document.getElementById(tabId);
    (window as any).bootstrap.Tab.getOrCreateInstance(tab).show();
    (tab as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' });
    
  }

  VerAnterior() {
    const totalImagenes = this.producto()!.imagenes.length;
    this.imagenSeleccionada.set((this.imagenSeleccionada() - 1 + totalImagenes) % totalImagenes);
  }

  VerSiguiente() {
    const totalImagenes = this.producto()!.imagenes.length;
    this.imagenSeleccionada.set((this.imagenSeleccionada() + 1) % totalImagenes);
  }
}

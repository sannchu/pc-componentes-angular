import { Component, inject, input, InputSignal } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import IProducto from '../../../_shared_/models/IProducto';
import { Router } from '@angular/router';

@Component({
  imports: [NgClass, NgStyle],
  selector: 'app-miniproducto',
  styleUrl: './miniproducto.css',
  templateUrl: './miniproducto.html',
})
export class MiniProducto {
  private _router=inject(Router);
  producto=input<IProducto>();
  Math = Math;

  SetProductoToDrag(event: DragEvent, productoId: string): void {
    // console.log('comenzando a arrastrar el producto a la cesta', productoId, '...objeto producto entero:', this.producto());

    // Se mete en la propiedad .dataTransfer del objeto event: DragEvent el objeto Producto
    // que se quiere añadir a la cesta, para que en el evento DROP pueda recuperarlo
    // y añadirse al carrito actual mediante el servicio (ver Header.OnDropCesta).
    event.dataTransfer?.setData('application/json', JSON.stringify(this.producto()));
    event.dataTransfer?.setData('text/plain', productoId);
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'copy';
    if (event.dataTransfer) event.dataTransfer.effectAllowed = 'copy';
  }
}

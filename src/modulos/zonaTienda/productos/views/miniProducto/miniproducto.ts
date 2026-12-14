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
}

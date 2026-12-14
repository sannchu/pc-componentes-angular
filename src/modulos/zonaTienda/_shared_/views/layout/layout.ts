import { Component, inject, signal, effect, Signal, computed } from '@angular/core';
import { OffcanvasCarrito } from '../../../carrito/views/offcanvas-carrito/offcanvas-carrito'
import { RouterOutlet, ActivatedRoute } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { WritableSignal } from '@angular/core';
import ICategoria from '../../../categorias/models/ICategoria';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import IResponseAPI from '../../../../_shared_/models/IResponseAPI';
import { httpResource, HttpResourceRef } from '@angular/common/http';
import { environment } from '../../../../../environments/environment.development';
@Component({
  imports: [Header, Footer, RouterOutlet, OffcanvasCarrito],
  selector: 'app-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
//  private activatedRoute = inject(ActivatedRoute);
//  pathCatSignal = toSignal(this.activatedRoute.queryParamMap.pipe(map(params => params.get('pathCat'))));
 petCategorias: HttpResourceRef<IResponseAPI | undefined> = httpResource<IResponseAPI>(
    ()=> `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Categorias?pathCat=principales`,
);
isLoading=computed(() => this.petCategorias.isLoading());
categorias=computed(() => this.petCategorias.value()?.datos.categorias || []);
}



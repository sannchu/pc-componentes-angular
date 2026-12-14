import { Component, computed, inject, input, Input, InputSignal } from '@angular/core';
import { ListaCategorias } from './ListaCategorias/lista-categorias';
import { WritableSignal } from '@angular/core';
import ICategoria from '../../../../zonaTienda/categorias/models/ICategoria';
import { signal } from '@angular/core';
import { PanelSubCats } from '../2_panel-sub-cats/panel-sub-cats';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [ PanelSubCats, ListaCategorias],
  selector: 'app-off-canvas-cats',
  styleUrl: './off-canvas-cats.css',
  templateUrl: './off-canvas-cats.html',
})
export class OffCanvasCats {

  
  categorias: InputSignal<ICategoria[] | undefined> = input.required<ICategoria[] | undefined>();
  // categoriasRef=httpResource<IResponseAPI>(
  //   ()=> `${environment.apiUrl}/Tienda/Categorias?pathCat=principales`
  // )
  // isLoadingCategorias = computed<boolean>(() =>  this.categoriasRef.isLoading()); 
  // errorLoadingCategorias = computed<boolean>(() =>  this.categoriasRef.error()?.message !== null); 
  // categorias=computed<ICategoria[] | undefined>(() => this.categoriasRef.value()?.datos.categorias);

  categoriaSeleccionada: WritableSignal<ICategoria | null> = signal<ICategoria | null>(null);

  ngOnInit() {
    // Ahora las categorías están garantizadas disponibles sincronamente
    if (this.categorias()) {
      console.log('✅ Categorías recuperadas en OffCanvasCats desde Layout:', this.categorias());
    }
  }

  CargarSubCats(catSeleccionada: ICategoria) {
    console.log('a cargar categorias de 2º nivel de:', catSeleccionada);
    this.categoriaSeleccionada.set(catSeleccionada);
  }

    CerrarPanelSubCats(){
    this.categoriaSeleccionada.set(null);
  }

}

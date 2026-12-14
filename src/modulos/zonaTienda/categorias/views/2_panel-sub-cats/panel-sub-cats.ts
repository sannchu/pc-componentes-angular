import { Component, computed, effect, inject, Injector, input, output, OutputEmitterRef, signal } from '@angular/core';
import ICategoria from '../../models/ICategoria';
import { environment } from '../../../../../environments/environment.development';
import { NgClass } from '@angular/common';
import { DropdownSubCats } from '../3_dropdown-sub-cats/dropdown-sub-cats';
import { httpResource } from '@angular/common/http';
import IResponseAPI  from '../../../../_shared_/models/IResponseAPI';

@Component({
  imports: [NgClass,DropdownSubCats],
  selector: 'app-panel-sub-cats',
  styleUrl: './panel-sub-cats.css',
  templateUrl: './panel-sub-cats.html',
})
export class PanelSubCats {
  
  
  subcategoriaAbierta=signal<ICategoria|null>(null);
  categoriaSeleccionada=input<ICategoria|null>(null);
  cerrarPanelSubCatsEvent:OutputEmitterRef<boolean>=output<boolean>();
  
  subcategorias=httpResource<IResponseAPI>(
    () => `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Categorias?pathCat=${this.categoriaSeleccionada()?.pathCat}`
  );

  constructor(){
    effect(
      () => {
        console.log('Categoria seleccionada recibida en PanelSubCats:', this.categoriaSeleccionada());
      }
    )

  }

  CerrarPanelSubCats(){
    this.cerrarPanelSubCatsEvent.emit(true);
  }
  
  ChangeCatAbierta(newCatOpen:ICategoria){
    this.subcategoriaAbierta.update(actual => (actual?._id === newCatOpen._id ? null : newCatOpen));
    // navigate(`/Productos?pathCat=${newCatOpen.pathCat}`);
  }
}

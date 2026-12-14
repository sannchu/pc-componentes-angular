import { Component, input, inject, computed, output, Injector } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import ICategoria from '../../models/ICategoria';
import { httpResource } from '@angular/common/http';
import IResponseAPI  from '../../../../_shared_/models/IResponseAPI';
import { environment } from '../../../../../environments/environment.development';

@Component({
  imports: [NgClass],
  selector: 'app-dropdown-sub-cats',
  styleUrl: './dropdown-sub-cats.css',
  templateUrl: './dropdown-sub-cats.html',
})
export class DropdownSubCats {
  private _injector = inject(Injector);
  private _router=inject(Router);

  subcategoria=input<ICategoria|null>(null);

  hijasRef=httpResource<IResponseAPI>(
    () => `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Categorias?pathCat=${this.subcategoria()?.pathCat}`,
    { injector: this._injector }
  );
  
  abierta=input<boolean>(false);
  changeCatAbiertaEvent=output<ICategoria>();
  
  CambiarAbierta(){
    this.changeCatAbiertaEvent.emit(this.subcategoria()!);
    //this.abierta.set(!this.abierta());
  }

    RecuperarProductos(hija:ICategoria){
    this._router.navigate(['/Productos', hija.pathCat, hija.nombre] );
  }
}

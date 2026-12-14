import { Component, input, output } from '@angular/core';
import ICategoria from '../../../models/ICategoria';

@Component({
  imports: [],
  selector: 'app-lista-categorias',
  styleUrl: './lista-categorias.css',
  templateUrl: './lista-categorias.html',
})
export class ListaCategorias {
  categorias=input<ICategoria[]>();
  categoriaSelecEvent=output<ICategoria>(); 

  SetCategoriaSeleccionada(cat: ICategoria) {
    console.log('✅ Categoria seleccionada para cargar sus subcategorias de 2º nivel:', cat);
    this.categoriaSelecEvent.emit(cat);
  }
}

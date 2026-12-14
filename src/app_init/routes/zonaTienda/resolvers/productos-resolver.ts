import { ResolveFn } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import IProducto from '../../../../modulos/zonaTienda/_shared_/models/IProducto';
import { PetNodeService } from '../../../../modulos/_shared_/controllers/services/pet-node-service';
import { inject } from '@angular/core';

export const productosResolver: ResolveFn<IProducto[]> = async (route, state) => {
  try {
      const _idCategoria = route.paramMap.get('idCategoria');
      const _nombreCat = route.paramMap.get('nombreCat');
      
      const _petNodeService = inject(PetNodeService);
      
      if (_idCategoria) {
        const productos = await lastValueFrom(_petNodeService.GetProductosByCategoria(_idCategoria));
        return productos?.datos?.productos ?? [];
      } else {
        return [];
      }

  } catch (error) {
    console.log(`error al resolver productos: ${error}`);
    return [];
  }
};

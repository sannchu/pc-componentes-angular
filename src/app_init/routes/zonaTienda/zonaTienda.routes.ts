import { Routes } from '@angular/router';
import { Home } from '../../../modulos/zonaTienda/home/views/home';
import { Productos } from '../../../modulos/zonaTienda/productos/views/productos';
import { ProductoDetalle } from '../../../modulos/zonaTienda/productoDetail/views/producto-detalle';
import { productosResolver } from './resolvers/productos-resolver';
import { ofertasProductosCatResolver } from './resolvers/ofertas-productos-cat-resolver';

export const routesZonaTienda: Routes = [
    { path:'', component: Home, pathMatch: 'full' },
    //el segmento variable de la ruta se extrae del componente usando el servicio ActivatedRoute
    //q hay q solicitar al modulo de inyeccion de dependencias dentro del componente
    // el servicio, tiene una propiedad 'params' q permite acceder a todos los segmentos variables
    //de la url
    { path:'Productos/:idCategoria/:nombreCat', 
      component: Productos, 
      resolve:{ productos: productosResolver, ofertasProductosCat: ofertasProductosCatResolver } //<---- hasta q no se obtienen los datos del resolver el modulo de enrutamiento no carga el componente Productos
    },
      { path: 'Producto/:idProducto', component: ProductoDetalle },

    
];

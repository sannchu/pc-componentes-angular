import { Routes } from '@angular/router';
import { routesZonaCliente } from './routes/zonaCliente/zonaCliente.routes';
import { routesZonaTienda } from './routes/zonaTienda/zonaTienda.routes';

export const routes: Routes = [
    ...routesZonaCliente,
    ...routesZonaTienda,
];

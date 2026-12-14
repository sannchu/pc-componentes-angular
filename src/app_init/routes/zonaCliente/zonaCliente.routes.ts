import { Routes } from '@angular/router';
import { LayoutDashBoard } from '../../../modulos/zonaCliente/dashboard/_shared_/views/layout-dash-board/layout-dash-board';
import { MiCuenta } from '../../../modulos/zonaCliente/dashboard/micuenta/views/mi-cuenta';
import { MisPedidos } from '../../../modulos/zonaCliente/dashboard/mispedidos/views/mis-pedidos';
import { MisDirecciones } from '../../../modulos/zonaCliente/dashboard/misdirecciones/views/mis-direcciones';
import { dashBoardResolver } from './resolvers/dash-board-resolver';

export const routesZonaCliente: Routes = [
    { path:'Cliente',
      children:[
        { path: 'LoginRegistro', loadComponent: ()=> import('../../../modulos/zonaCliente/auth/views/login-registro/login-registro').then(m => m.LoginRegistro) },
        // control de acceso a las rutas del dashboard mediante GUARD: CanActivate...si no deja acceso, el GUARD debe redirigir
        // al LoginRegistro para q el usuario se loguee correctamente antes de acceder al dashboard
        { path: 'DashBoard',
          component: LayoutDashBoard,
          resolve: { dashBoardOptions: dashBoardResolver },
          children:[
            {
              path:'MiCuenta',
              children:[
                { path:'MisDatos', component: MiCuenta },
                { path:'MisPedidos', component: MisPedidos },
                { path:'MisDirecciones', component: MisDirecciones },
              ]
            },
            {
              path:'Pedidos',
              children:[
                { path:'MisPedidos', component: MisPedidos },
              ]
            }


          ]
        }
      ]
     }
    
];

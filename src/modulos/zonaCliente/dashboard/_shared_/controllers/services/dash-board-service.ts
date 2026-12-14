import { Service } from '@angular/core';
import IDashBoardOption from '../../models/IDashBoardOption';

const opcionesDashBoard: IDashBoardOption[] = [
    { 
        label:'Pedidos y Devoluciones', 
        path:'/Cliente/DashBoard/Pedidos', 
        icono:'fa-solid fa-box', 
        subOpciones:[
            { label:'Pedidos, devoluciones y facturas', path:'/Cliente/DashBoard/Pedidos/MisPedidos', icono:'' },
            { label:'Historial de devoluciones', path:'/Cliente/DashBoard/Pedidos/Devoluciones', icono:'' },
            { label:'Plan renove', path:'', icono:'' },
            { label:'Productos digitales', path:'', icono:'' },
            { label:'Area de seguros', path:'', icono:'' },
        ]
    },
    { 
        label:'Mi Cuenta', 
        path:'/Cliente/DashBoard/MiCuenta', 
        icono:'fa-solid fa-user', 
        subOpciones:[
            { label:'Mis datos', path:'/Cliente/DashBoard/MiCuenta/MisDatos', icono:'' },
            { label:'Mis direcciones', path:'/Cliente/DashBoard/MiCuenta/MisDirecciones', icono:'' },
            { label:'Mis suscripciones', path:'', icono:'' },
            { label:'Mis documentos', path:'', icono:'' },
            { label:'Lista de deseos', path:'', icono:'' },
            { label:'Mis configuraciones de PC', path:'', icono:'' },
            { label:'Mensajes', path:'', icono:'' },
            { label:'Opiniones', path:'', icono:'' },
            { label:'Ranking de usuarios', path:'', icono:'' },
        ]
    },
    { 
        label:'Pago', 
        path:'/Cliente/DashBoard/Pago', 
        icono:'fa-solid fa-credit-card', 
        subOpciones:[
            { label:'Tarjetas vinculadas', path:'/Cliente/DashBoard/Pago/Tarjetas', icono:'' },
            { label:'Cupones descuento', path:'', icono:'' },
            { label:'Saldos a favor', path:'', icono:'' },
            { label:'Tarjetas regalo', path:'', icono:'' },
        ]
    },
    { 
        label:'¿Necesitas ayuda?', 
        path:'/Cliente/DashBoard/NecesitasAyuda', 
        icono:'fa-solid fa-circle-question', 
        subOpciones:[
            { label:'Devoluciones y garantias', path:'/Cliente/DashBoard/NecesitasAyuda/Devoluciones', icono:'' },
            { label:'Devolver un regalo', path:'', icono:'' },
            { label:'Servicio de reparaciones', path:'', icono:'' },
            { label:'Centro de soporte', path:'', icono:'' },
        ]
    },
    { 
        label:'Cerrar sesión', 
        path:'', 
        icono:'fa-solid fa-right-from-bracket', 
        subOpciones:[]
    },
];

@Service()
export class DashBoardService {
    getOpcionesDashBoard(): IDashBoardOption[] {
        return opcionesDashBoard;
    }
}

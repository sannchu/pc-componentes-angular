import { Service, signal, WritableSignal } from '@angular/core';
import ICarrito from '../../../zonaTienda/carrito/models/ICarrito';
import ICliente from '../../../zonaCliente/_shared_/models/Cliente';
import IItemPedido from '../../../zonaTienda/carrito/models/IItemPedido';

//servicio q va a exponer al resto de componentes del proyecto los datos a nivel global:
// - datos del cliente logueado
// - datos de sesion: accessToken, refreshToken, etc
// - datos del carrito de la compra actual
//seran metodos de la clase publicos que manejen señales encapsuladas con los datos del clientes, del carrito actual y de la sesion

@Service()
export class StateGlobalService {
    private _carritoInicial:ICarrito = {
        itemsPedido: [],
        unidadesPedido: 0,
        subtotal: 0,
        gastosEnvio: 2,
        iva: 0.12,
        total: 0,
    }
    private _cliente=signal<ICliente | null>(null);
    private _session=signal<{ accessToken: string; refreshToken?: string; } | null>(null);
    private _carrito=signal<ICarrito>(this._carritoInicial);

    
    //#region ------------------------ metodos para zona Cliente --------------------------------------------
    GetCliente(): WritableSignal<ICliente | null> {
        if(this._cliente() === null ) {
            const clienteFromStorage = localStorage.getItem('cliente');
            if(clienteFromStorage) {
                this._cliente.set(JSON.parse(clienteFromStorage as string));
            } 
        }
        return this._cliente;
    }

    
    SetCliente(datosNuevoscliente: Partial<ICliente>): void {
        if(!this._cliente()) {
            const clienteFromStorage = localStorage.getItem('cliente');
            if(clienteFromStorage) {
                this._cliente.set(JSON.parse(clienteFromStorage as string));
            }
        }
        this._cliente.update( (clienteActual:ICliente| null) => ({ ...clienteActual!, ...datosNuevoscliente }) );    
        localStorage.setItem('cliente', JSON.stringify(this._cliente()));
    }


    ClearCliente(): void {
        this._cliente.set(null);
        localStorage.removeItem('cliente');
    }
    //#endregion ----------------------------------------------------------------------------------------------

    //#region ------------------------ metodos zona Tokens-Sesion -----------------------------------------------

    IsLoggedIn(): boolean {
        return this._session() !== null || localStorage.getItem('session') as string !== null;
    }


    GetSession(): WritableSignal<{ accessToken: string; refreshToken?: string; } | null> {
            if(this._session() === null) {
                const sessionFromStorage = localStorage.getItem('session');
                if(sessionFromStorage) {
                    this._session.set(JSON.parse(sessionFromStorage as string));
                } 
            }
            return this._session;
    }

    SetSession(sessionTokens: { accessToken: string; refreshToken?: string; }): void {
        this._session.set(sessionTokens);
        localStorage.setItem('session', JSON.stringify(this._session()));
    }

    ClearSession(): void {
        this._session.set(null);
        localStorage.removeItem('session');
    }
    //#endregion ----------------------------------------------------------------------------------------------

    //#region ------------------------ metodos zona Carrito ------------------------------------------------------
    GetCarrito(): WritableSignal<ICarrito> {
        if(this._carrito() === null) {
            const carritoFromStorage = localStorage.getItem('carrito');
            if(carritoFromStorage) {
                this._carrito.set(JSON.parse(carritoFromStorage as string));
            } else {
                this._carrito.set(this._carritoInicial);
            }
        }
        return this._carrito;
    }

    SetCarrito(accion:string, item:IItemPedido): void {
        if(!this._carrito()) {
            const carritoFromStorage = localStorage.getItem('carrito');
            if(carritoFromStorage) {
                this._carrito.set(JSON.parse(carritoFromStorage as string));
            } else {
                this._carrito.set(this._carritoInicial);
            }
        }

        this._carrito.update( (carritoActual:ICarrito | null) => {
            let _posicionItem = carritoActual!.itemsPedido.findIndex( (i:IItemPedido) => i.producto._id === item.producto._id);
            let _itemsPedido = [...carritoActual!.itemsPedido];

            switch(accion)
            {
                case 'agregar':
                    if(_posicionItem === -1) {
                        _itemsPedido.push(item);
                    } else {
                        _itemsPedido[_posicionItem].cantidad += item.cantidad;
                    }
                    break;

                case 'eliminar':
                    _itemsPedido = _itemsPedido.filter(i => i.producto._id !== item.producto._id);
                    break;

                case 'actualizar':
                    if(_posicionItem !== -1) {
                        _itemsPedido[_posicionItem].cantidad = item.cantidad;
                    }
                    break;
            }
            let _subtotal = _itemsPedido.reduce((acc, i) => acc + i.cantidad * i.producto.precio, 0);
            let _unidadesPedido = _itemsPedido.reduce((acc, i) => acc + i.cantidad, 0);
            let _iva = _subtotal * 0.21; // Assuming 21% VAT
            let _total = _subtotal + (carritoActual!.gastosEnvio ?? 0) + _iva;

            return {
                ...carritoActual!,
                itemsPedido: _itemsPedido,
                subtotal: _subtotal,
                unidadesPedido: _unidadesPedido,
                iva: _iva,
                total: _total
            };
        });
        localStorage.setItem('carrito', JSON.stringify(this._carrito()));
    }

    ClearCarrito(): void {
        this._carrito.set(this._carritoInicial);
        localStorage.removeItem('carrito');
    }
    //#endregion --------------------------------------------------------------------------------------------------


}

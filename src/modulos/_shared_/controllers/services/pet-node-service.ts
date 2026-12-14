import { inject, ResourceParamsContext, Service } from '@angular/core';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import IResponseAPI from '../../models/IResponseAPI';
import IProducto from '../../../zonaTienda/_shared_/models/IProducto';

@Service()
export class PetNodeService {
    //---------------------- asi NO SE HACE EN SERVICIOS, FUNCIONA, PERO NO SE HACE ASI ---------------------------------------------------------------------------------------------
    // se haria usando servicio HttpClient (de Angular) y sus métodos get, post, etc. para realizar las peticiones HTTP de manera más estándar y manejable.
    //_------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // async GetProductosByCategoria(categoriaId: string):Promise<IProducto[]> {
    //     // Implementación para obtener productos por categoría...en servicios no se usan HtttpResourceRef, solo en componentes, pq necesitarias un timer para sondear si ha llegado ya la respuesta del server o no
    //     // a esto se le llama timer-polling y se hace con setTimeout o setInterval  (mejor con setTimeout pq evita el solapamiento de peticiones, no lanza otra hasta q la inicial se completa, con setInterval podrían
    //     //  solaparse una peticion tras otra en el server)
    //     // este peticion con el timer ademas necesita de algún mecanismo para esperar la respuesta
    //     // asincrónica antes de retornar los datos, ¿como se hace? envolviendo en un observable o promesa esta peticion con httpResource
    //     //
    //     try{
    //         return new Promise<IProducto[]>((resolve, reject) => {
    //             const _petProductos:HttpResourceRef<IResponseAPI|undefined>=httpResource<IResponseAPI>(
    //                 (ctx:ResourceParamsContext)=> `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Productos?pathCat=${categoriaId}`
    //             );
    //             const checkLoading = () => {
    //                 if(!_petProductos.isLoading()){
    //                     if(_petProductos.error()){
    //                         reject(new Error(`error al obtener productos de categoria: ${categoriaId}: ${_petProductos.error()?.message}`));

    //                     } else if(_petProductos.value()){
    //                         resolve(_petProductos.value()?.datos.productos as IProducto[]);
    //                     } else {
    //                         resolve([]);
    //                     }
    //                 } else {
    //                     setTimeout(checkLoading, 100); //<--- timer-polling (sondeo al server): el tiempo de espera antes de volver a comprobar si la petición ha finalizado, es de 100ms en este caso dependera de como este la red, etc
    //                 }
    //             };
    //             checkLoading();
    //         });
    //     } catch(error){
    //         console.log(`error al obtener productos de categoria: ${categoriaId}: ${error}`);
    //         return [];
    //     }


    //     // const _petProductos:HttpResourceRef<IResponseAPI|undefined>=httpResource<IResponseAPI>(
    //     //                         (ctx:ResourceParamsContext)=> `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Productos?pathCat=${categoriaId}`
    //     //     );
    //     // if( !_petProductos.isLoading()){
    //     //     if( _petProductos.error()) {
    //     //         console.log(`error al obtener productos de categoria: ${categoriaId}: ${_petProductos.error()?.message}`)
    //     //     }
    //     //     if(_petProductos.value()){
    //     //         return _petProductos.value()?.datos.productos as IProducto[];
    //     //     } else {
    //     //         return [];
    //     //     }
    //     // }
    //     // return []; //<---- si lo dejo asi, seguramente retornará un array vacío mientras se carga la información pq operacion es asincrona

    // }
    private _httpClient:HttpClient=inject(HttpClient);

    GetProductosByCategoria(categoriaId: string): Observable<IResponseAPI> {
        return this._httpClient
                    .get<IResponseAPI>(`${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Productos?pathCat=${categoriaId}`)
    }

    GetProductoById(productoId: string): Observable<IProducto|null> {
        return this._httpClient
                    .get<IResponseAPI>( `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Producto/${productoId}`)
                    .pipe(
                            map( (data:IResponseAPI) => data?.codigo === 0 ? data.datos.producto as IProducto : null),
                            catchError(error => {
                                                    console.error('Error fetching producto:', error);
                                                    return of(null);
                                        }
                                    )
                        );
    }

    GetCategorias(categoriaId:string='raices'): Observable<IResponseAPI> {
        return this._httpClient
                    .get<IResponseAPI>(`${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Categorias?pathCat=${categoriaId}`);
    }

    
    Login(email:string, passowrd:string): Observable<IResponseAPI> {
        return this._httpClient
                    .post<IResponseAPI>(
                        `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Login`, 
                        { email, passowrd });
    }
}

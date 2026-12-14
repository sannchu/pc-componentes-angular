import { Component, computed, inject, ResourceParamsContext, Signal, signal } from '@angular/core';
import { MiniProducto } from './miniProducto/miniproducto';
import { ActivatedRoute, Params } from '@angular/router';
import { Subscription } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { httpResource, HttpResourceRef } from '@angular/common/http';
import IResponseAPI from '../../../_shared_/models/IResponseAPI';
import { environment } from '../../../../environments/environment.development';
import IProducto from '../../_shared_/models/IProducto';
import { PetNodeService } from '../../../_shared_/controllers/services/pet-node-service';

@Component({
  imports: [MiniProducto],
  selector: 'app-productos',
  styleUrl: './productos.css',
  templateUrl: './productos.html',
})
export class Productos {
  activatedRoute=inject(ActivatedRoute);

  paramsSignal:Signal<Params|undefined>=toSignal( this.activatedRoute.params );
  queryParamsSignal:Signal<Params|undefined>=toSignal( this.activatedRoute.queryParams ); //...? pagina=1 & numProdsPagina=10
 
  //---- señales derivadas de los parámetros variables de la ruta -----
  idCategoria=computed<string>( ()=> this.paramsSignal()?.['idCategoria'] || '' )
  nombreCat=computed<string>( ()=> this.paramsSignal()?.['nombreCat'] || '' )

  //---- señales derivadas de los parámetros querystring de la ruta -----
  pagina=computed<string>( ()=> this.queryParamsSignal()?.['pagina'] || '1' )
  numProdsPagina=computed<string>( ()=> this.queryParamsSignal()?.['numProdsPagina'] || '10' )

//#region ---------------------- obtencion de los productos asociados a la categoria seleccionada por el resolver ------
  //productos=computed<IProducto[]>( ()=> this.activatedRoute.snapshot.data['productos'] as IProducto[] || [] )
  //ofertasProductosCat=computed<IProducto[]>( ()=> this.activatedRoute.snapshot.data['ofertasProductosCat'] as IProducto[] || [] )
//#endregion


 //#region -------------------- obtencion de productos asociados a ese idCategoria mediante servicio de app --------------
   private _petNodeService=inject(PetNodeService);
   productosResponse=toSignal( this._petNodeService.GetProductosByCategoria(this.idCategoria()) );
   productos=computed<IProducto[]>( ()=> this.productosResponse()?.datos.productos || [] ) 
 //#endregion

 //#region --------------------- obtencion de productos asociados a ese idCategoria mediante httpResouce ----------------
//   petProductos:HttpResourceRef<IResponseAPI|undefined>=httpResource<IResponseAPI>(
//     //funcion que puede devolver un string con la url a la que se hace la peticion HTTP por GET
//     //o un objeto con opciones adicionales para la petición HTTP
//     //{ method: '....', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({....}) }
//     (ctx:ResourceParamsContext)=> `${environment.apiBaseUrl}${environment.apiEndPointsTiendaBase}/Productos?pathCat=${this.idCategoria()}`
//  )
//  isLoading: Signal<boolean> = computed(() => this.petProductos.isLoading());
//  errorsInPetProductos: Signal<Error|undefined> = computed(() => this.petProductos.error());
//  productos: Signal<IProducto[]> = computed(() => this.petProductos.value()?.datos.productos || []);

 //#---------------------------------------------------------------------------------------------------------------------



  //#region -------------------- solucion vieja como mariluz, con observables y subscripcion...huele a rancio -------------
  // idCategoria=signal<string>('')
  // nombreCat=signal<string>('') 
  // cierreObsParams:Subscription|null=null;

  // constructor(){
  //   // this.activatedRoute.params.subscribe(
  //   //   {
  //   //     next:( value:Params)=>{},
  //   //     error: (err:any)=>{},
  //   //     complete: ()=>{}
  //   //   }
  //   // )
  //   this.cierreObsParams=this.activatedRoute.params.subscribe(
  //                             ( value:Params)=>{
  //                               console.log('valor de parametros o segmentos variables en la ruta q carga este componente...', value);
  //                               this.idCategoria.set(value['idCategoria'] || '');
  //                               this.nombreCat.set(value['nombreCat'] || '');
  //                             },
  //   )
  // }  

  // ngOnDestroy(){
  //   if(this.cierreObsParams){
  //     this.cierreObsParams.unsubscribe();
  //   }
  // } 
  //#endregion
  
}

import { Component, ElementRef, inject, Signal, signal, viewChild, WritableSignal } from '@angular/core';
import { email, FieldTree, form, FormField, FormRoot, maxLength, minLength, pattern, required, SchemaPathTree, submit, TreeValidationResult, validate } from '@angular/forms/signals';


import { ICajaTexto } from '../../models/ICajaTexto';
import { environment } from '../../../../../environments/environment.development';
import IFormLoginRegistro from '../../models/formModels/IFormLoginRegistro';
import { StateGlobalService } from '../../../../_shared_/controllers/services/state-global-service';
import { Router } from '@angular/router';

@Component({
  imports: [FormField],//, FormRoot],
  selector: 'app-login-registro',
  //standalone: true,
  styleUrl: './login-registro.css',
  templateUrl: './login-registro.html'
})
export class LoginRegistro {
  private _stateGlobalSvc=inject(StateGlobalService);
  private _router=inject(Router);


  enLogin:WritableSignal<boolean>=signal<boolean>(true);
 
  //señal para referenciar el contenedor del reCaptcha en el DOM: viewChild<tipo de elemento del dom>('selector_variable_template')
  recaptchaContainer:Signal<ElementRef<HTMLElement>|undefined>=viewChild<ElementRef<HTMLElement>>('recaptchaContainer');
  idWidgetRecaptcha:number=0;

  cajasTexto:Array<ICajaTexto>= [
        { placeholder: "Nombre", type: "text", id: "nombre", enLogin: false, enRegistro: true },
        { placeholder: "E-mail*", type: "email", id: "email", enLogin: true, enRegistro: true },
        { placeholder: "Contraseña*", type: "password", id: "password", enLogin: true, enRegistro: true },
        { placeholder: "Repetir Contraseña*", type: "password", id: "repassword", enLogin: false, enRegistro: true }
  ];

 //#region --------- signal form para loginRegistro --------------------------------------- 
 //1º paso) modelo para el signal-form con los campos que queremos mapear del formulario de login/registro:
  formLoginRegistroModel: WritableSignal<IFormLoginRegistro> = signal<IFormLoginRegistro>(
                                                                              {
                                                                                    nombre: '',
                                                                                    email: '',
                                                                                    password: '',
                                                                                    repassword: ''
                                                                                  }
                                                                            );
  //2º paso) mapeamos con funcion "form" de @angular/signals  cada una de las props.del modelo con un campo del
  //formulario. 
  formLoginRegistro=form(
      this.formLoginRegistroModel, //<------------------------------------------------ 1º parametro: el signal que contiene el modelo del formulario
      ( schema: SchemaPathTree<IFormLoginRegistro>)=>{ //<--------------------------- 2º parametro: funcion que define validaciones sobre campos del modelo del formulario
         //dentro del cuerpo de la funcion empiezo a definir reglas de validacion mediante funciones señal predefinidas de validacion
         //o funciones-señal para hacer validaciones personalizadas
         required(schema.nombre,{ message: "* El nombre es obligatorio", when: () => !this.enLogin()});
         required(schema.email,{ message: "* El email es obligatorio"});
         required(schema.password,{ message: "* La contraseña es obligatoria"});
         required(schema.repassword,{ message: "* La confirmación de la contraseña es obligatoria",  when: () => !this.enLogin()});
         email(schema.email,{ message: "* El email no es válido"});
         minLength(schema.password, 6, { message: "* La contraseña debe tener al menos 6 caracteres" });
         minLength(schema.repassword, 6,  { message: "* La confirmación de la contraseña debe tener al menos 6 caracteres",  when: () => !this.enLogin() });
         maxLength(schema.password, 20, { message: "* La contraseña no puede tener más de 20 caracteres" });
         maxLength(schema.repassword, 20, { message: "* La confirmación de la contraseña no puede tener más de 20 caracteres",  when: () => !this.enLogin() });
         pattern(schema.password, /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).+$/, { message: "* La contraseña debe contener al menos una letra mayúscula, un número y un carácter especial" });
         validate(schema.repassword,({ value, valueOf})=>{
            //si devuelve null la funcion de validacion considera que el campo es valido
            //si devuelve un objeto con este formato { kind: 'string_tipo_error', message:'mensaje de error a mostrar en vista' } el campo es invalido
            if(this.enLogin()) return null;
            if(value() !== valueOf(schema.password)){
               return { kind: 'errorPasswordsNoCoinciden', message: "* Las contraseñas no coinciden" };
            }
            return null;
         }) 
      },
      { //<-------------------------------------------------------------------------- 3º parametro: defincion de SUBMIT datos del modelo, siempre q  pasen validaciones de campos y necesitas directiva [formRoot] en tag <form></form>
      //   submission:{
      //     action: async (
      //               field: FieldTree<IFormLoginRegistro, string | number, "writable">, 
      //               detail: {
      //                         root: FieldTree<IFormLoginRegistro, string | number, "writable">;
      //                         submitted: FieldTree<unknown, string | number, "writable">;
      //                         }
      //               ): Promise<TreeValidationResult> =>
      //               {
      //                 //si devuelvo null o undefined, significa que el submit de datos fue OK....
      //                 //si devuelvo objeto con este formato: { kind:'tipo_error', message: 'mensaje de error' } significa que hubo un error en el submit
      //                 const petLoginRegistroNodeJS=await fetch(
      //                   this.enLogin() ? 'http://localhost:3000/api/Cliente/Login' : 'http://localhost:3000/api/Cliente/Registro',{
      //                     method: 'POST',
      //                     headers: {
      //                       'Content-Type': 'application/json'
      //                     },
      //                     body: JSON.stringify({
      //                       nombre: field.nombre(),
      //                       email: field.email(),
      //                       password: field.password(),
      //                       recaptchaToken: (window as any).grecaptcha.enterprise.getResponse(this.idWidgetRecaptcha)
      //                     })
      //                     //body: JSON.stringify(detail.root)
      //                   }
      //                 )
      //                 const respuestaLoginRegistro=await petLoginRegistroNodeJS.json();
      //                 if(respuestaLoginRegistro.codigo !==0 ){
      //                   return { kind:'errorAPI', message: ` * Error en la API: ${respuestaLoginRegistro.mensaje}` }
      //                 } else {
      //                   //si estoy en Login  metemos datos del cliente y sesion en servicio q controla state-global
      //                   //redireccionar a página principal o dashboard del cliente
      //                 }
                      
                      
      //               }
      // }
    }
  )
  //3º paso) mapear los campos del formulario  <input...> con cada prop. del modelo del formLoginRegistro 
  // mediante directivas [formField]="propiedad"
 //#endregion --------------------------------------------------------------------------------------------



  
  // constructor(private _storeGlobal:StoreGlobal){
  //   this.storeGlobal=this.storeGlobal;
  // }
 
  ngOnInit(): void {
    // Aquí puedes inicializar el reCaptcha o cualquier otra lógica al cargar el componente
    //1º vemos si esta cargada la libreria de reCaptcha y existe el  objeto window.grecaptcha
    if ( (window as any).grecaptcha ) {
      // Inicializar el widget de reCaptcha dentro del <div...> al que hace referencia la señal recaptchaContainer 
      // almacenamos en prop.del componente el id del widget generado por reCaptcha para despues poder recuperar el token generado
      // por google para ese widget específico.
      this.idWidgetRecaptcha=(window as any).grecaptcha.enterprise.render(
                                          this.recaptchaContainer()?.nativeElement,
                                          {
                                            sitekey: environment.recaptchaPublicIDSiteKey, //<---- id clave publica de reCaptcha generada en console.cloud
                                            action: 'LOGIN'
                                          }
                                        );
    } else {
      console.error('La librería de reCaptcha no está cargada....no puedo renderizar el widget');
    }

  }
 
 
 
 
  HandleLoginWithGoogle():void{
  
 }

  SwitchLoginRegistro():void{
    this.enLogin.set(!this.enLogin());
  }

  // ChangeFormData(id:string, valorCaja:string):void{
  //   console.log(`cambio en la caja de texto con id: ${id} y valor: ${valorCaja}`);
  // }

  async SubmitForm():Promise<void>{
    console.log(`submit del formulario, estado del mismo: ${this.formLoginRegistro().errorSummary()} .... valid: ${this.formLoginRegistro().valid()}`);
    
    //hago el submit de los datos del formulario manualmente....usando funcion signal: submit()
    const resultadoSubmit:boolean=await submit(
        this.formLoginRegistro,
        async (
                  field: FieldTree<IFormLoginRegistro, string | number, "writable">, 
                  detail: {
                            root: FieldTree<unknown, string | number, "writable">;
                            submitted: FieldTree<IFormLoginRegistro, string | number, "writable">;
                            }
                  ): Promise<TreeValidationResult> =>
                  {
                    //si devuelvo null o undefined, significa que el submit de datos fue OK....
                    //si devuelvo objeto con este formato: { kind:'tipo_error', message: 'mensaje de error' } significa que hubo un error en el submit
                   
                   console.log('Enviando datos al servidor...valor de field y detail:', field, detail);
                    try {
                      const petLoginRegistroNodeJS=await fetch(
                        `http://localhost:3000/api/Cliente/${this.enLogin() ? 'Login' : 'Registro'}`,
                        {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify({
                            nombre: field().value().nombre,
                            email: field().value().email,
                            password: field().value().password,
                            tokenReCaptcha: (window as any).grecaptcha.enterprise.getResponse(this.idWidgetRecaptcha)
                          })
                        }
                      )
                      
                      if (!petLoginRegistroNodeJS.ok) {
                        return { kind:'networkError', message: `Error de red: ${petLoginRegistroNodeJS.statusText}` }
                      }
                      
                      const respuestaLoginRegistro=await petLoginRegistroNodeJS.json();
                      if(respuestaLoginRegistro.codigo !==0 ){
                        return { kind:'errorAPI', message: ` * Error en la API: ${respuestaLoginRegistro.mensaje}` }
                      } else {
                        //si estoy en Login  metemos datos del cliente y sesion en servicio q controla state-global
                        this._stateGlobalSvc.SetCliente(respuestaLoginRegistro.datos.cliente);
                        this._stateGlobalSvc.SetSession( 
                              { 
                                accessToken: respuestaLoginRegistro.datos.accessToken, 
                                refreshToken: respuestaLoginRegistro.datos.refreshToken ?? '' 
                              } 
                          );
                        //redireccionar a página principal o dashboard del cliente
                        this._router.navigate(['/']);
                      }
                    } catch (error: unknown) {
                      const errorMsg = error instanceof Error ? error.message : 'Error desconocido';
                      return { kind:'fetchError', message: `Error al conectar con el servidor: ${errorMsg}` }
                    }
                  }
    );
    if(resultadoSubmit){
      console.log('Submit exitoso');
    } else {
      console.log('Submit fallido');
    }



  }
}

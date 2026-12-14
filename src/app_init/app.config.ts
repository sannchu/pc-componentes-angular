import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), //<----- define la inyeccion del modulo de enrutamiento de angular: servicios,...
                          //la funcion de inyeccion recibe como parametro un array de objetos Route
                          //cada objeto Route define para una ruta especifica, el componente a cargar para esa ruta
                          //dentro de componente <router-outlet> </router-outlet>
    provideHttpClient() // <----- define la inyeccion del modulo HttpClient de angular para realizar peticiones HTTP
  
  ]
  
}                

import { Component, inject, input, InputSignal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-sesion-button',
  styleUrl: './sesion-button.css',
  templateUrl: './sesion-button.html',
})
export class SesionButton {
  private _router=inject(Router);
  
  sesionIniciada:InputSignal<boolean> = input<boolean>(false);
  email:InputSignal<string> = input<string>('');
  icono:InputSignal<string> = input<string>('');

  HandlerClickBotonSesion(){
    if(this.sesionIniciada()){
      this._router.navigate(['/Cliente/DashBoard/MiCuenta/MisDatos']);
    }else{
      this._router.navigate(['/Cliente/LoginRegistro']);
    }    
  }
}

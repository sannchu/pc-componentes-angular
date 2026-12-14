import IFormLoginRegistro from './formModels/IFormLoginRegistro';

export interface ICajaTexto {
    //id: string;
    id: keyof IFormLoginRegistro;
    type: string;
    placeholder: string;
    enLogin: boolean;
    enRegistro: boolean;
}
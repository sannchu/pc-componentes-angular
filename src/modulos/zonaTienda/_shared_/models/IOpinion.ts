export default interface IOpinion {
  _id: string;
  idUsuario: string;
  nombreUsuario: string;
  avatarUsuario: string;
  texto: string;
  valoracion: number;
  pros: string[];
  contras: string[];
  fecha: Date;
  variante?:string
}
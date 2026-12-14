export default interface IPregunta {
  _id: string;
  idUsuario: string;
  nombreUsuario: string;
  avatarUsuario: string;
  texto: string;
  fecha: Date;
  respuestas: Array<{
    _id: string;
    idUsuario: string;
    nombreUsuario: string;
    avatarUsuario: string;
    texto: string;
    fecha: Date;
  }>;
}
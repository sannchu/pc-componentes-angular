import IOpinion from "./IOpinion";
import IPregunta from "./IPregunta";

export default interface IProducto {
  _id: string;
  nombre: string;
  marca:string;
  sku: string;
  partNumber: string;
  descripcion: string;
  precio: number;
  pathCategoria: string;
  descuento: {
    tieneDescuento: boolean;
    porcentaje?: number;
    precioOriginal?: number;
    tipo?:string;
    etiqueta?: string;
  };
  disponible?: boolean;
  caracteristicas: string[];
  especificaciones: { [key: string]: string };
  valoracionMedia: number;
  numeroOpiniones: number;
  vendedor: string;
  url: string;
  imagenes: string[];
  opiniones?: Array<IOpinion>;
  preguntas?: Array<IPregunta>;
}
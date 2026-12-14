import IProducto from "../../_shared_/models/IProducto";

export default interface IItemPedido {
  producto: IProducto;
  cantidad: number;
}
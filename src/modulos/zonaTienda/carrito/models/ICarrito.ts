import IItemPedido from "./IItemPedido";

export default interface ICarrito {
    itemsPedido: Array<IItemPedido>,
    unidadesPedido: number,
    subtotal: number,
    gastosEnvio: number,
    iva: number,
    total: number
}
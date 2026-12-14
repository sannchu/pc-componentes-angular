export default interface IDashBoardOption {
    label: string;
    path: string;
    icono: string;
    subOpciones?: Array<{
        label: string;
        path: string;
        icono: string;
    }>;
}
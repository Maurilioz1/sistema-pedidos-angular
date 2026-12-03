export interface ItemPedido {
    readonly produtoId: number;
    readonly nomeProduto: string;
    readonly quantidade: number;
    readonly precoUnitarioCentavos: number;
}

export interface Pedido {
    readonly id: string;
    readonly clienteId: number;
    readonly nomeCliente: string;
    readonly criadoEm: string;
    readonly itens: readonly ItemPedido[];
}

export function calcularTotalCentavos(itens: readonly ItemPedido[]): number {
    return itens.reduce(
        (total, item) => total + item.precoUnitarioCentavos * item.quantidade,
        0,
    );
}
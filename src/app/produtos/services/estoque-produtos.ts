import { inject, Injectable } from '@angular/core';
import { RegistroPedidos } from '../../pedidos/services/registro-pedidos';

@Injectable({ providedIn: 'root' })
export class EstoqueProdutos {
    private readonly registroPedidos = inject(RegistroPedidos);

    consultarSaldo(produtoId: number, estoqueCatalogo: number): number | null {
        const quantidadesVendidas = this.registroPedidos.quantidadesVendidas();

        if (quantidadesVendidas === null) {
            return null;
        }

        const quantidadeVendida = quantidadesVendidas.get(produtoId) ?? 0;
        return Math.max(0, estoqueCatalogo - quantidadeVendida);
    }
}
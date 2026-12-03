import { Service } from '@angular/core';

@Service()
export class AreasVisaoGeral {
    listarAreas() {
        return [
            { id: 'clientes', area: 'Clientes', rota: '/clientes' },
            { id: 'produtos', area: 'Produtos', rota: '/produtos' },
            { id: 'pedidos', area: 'Pedidos', rota: '/pedidos' },
        ] as const;
    }
}

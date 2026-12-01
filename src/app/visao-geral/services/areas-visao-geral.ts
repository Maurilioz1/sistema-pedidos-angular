import { Service } from '@angular/core';

@Service()
export class AreasVisaoGeral {
    listarAreas() {
        return [
            { area: 'Clientes' },
            { area: 'Produtos' },
            { area: 'Pedidos' },
        ] as const;
    }
}

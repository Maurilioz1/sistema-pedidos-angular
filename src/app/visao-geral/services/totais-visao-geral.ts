import { Service } from '@angular/core';

@Service()
export class TotaisVisaoGeral {
    listarTotais() {
        return [
            { area: 'Clientes', quantidade: 3 },
            { area: 'Produtos', quantidade: 5 },
            { area: 'Pedidos', quantidade: 0 },
        ] as const;
    }
}

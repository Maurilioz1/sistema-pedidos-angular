import { Routes } from '@angular/router';

export const pedidosRoutes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
            import('./components/pagina-pedidos/pagina-pedidos').then(
                ({ PaginaPedidos }) => PaginaPedidos,
            ),
    },
    {
        path: 'novo',
        loadComponent: () =>
            import('./components/novo-pedido/novo-pedido').then(({ NovoPedido }) => NovoPedido),
    },
];
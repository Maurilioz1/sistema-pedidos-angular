import { Routes } from '@angular/router';
import { PaginaInicial } from './visao-geral/pagina-inicial';

export const routes: Routes = [
    { path: '', pathMatch: 'full', component: PaginaInicial },
    {
        path: 'produtos',
        loadChildren: () =>
            import('./produtos/produtos.routes').then(({ produtosRoutes }) => produtosRoutes),
    },
    {
        path: 'clientes',
        loadChildren: () =>
            import('./clientes/clientes.routes').then(({ clientesRoutes }) => clientesRoutes),
    },
    {
        path: 'pedidos',
        loadChildren: () =>
            import('./pedidos/pedidos.routes').then(({ pedidosRoutes }) => pedidosRoutes),
    },
    {
        path: '**',
        loadComponent: () =>
            import('./layout/pagina-nao-encontrada/pagina-nao-encontrada').then(
                ({ PaginaNaoEncontrada }) => PaginaNaoEncontrada,
            ),
    },
];  
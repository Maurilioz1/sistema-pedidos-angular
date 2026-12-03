import { Routes } from '@angular/router';

export const clientesRoutes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
            import('./components/lista-clientes/lista-clientes').then(
                ({ ListaClientes }) => ListaClientes,
            ),
    },
];
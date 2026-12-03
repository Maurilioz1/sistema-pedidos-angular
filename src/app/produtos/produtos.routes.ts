import { Routes } from '@angular/router';
import { idProdutoValidoGuard } from './guards/id-produto-valido.guard';

export const produtosRoutes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
            import('./components/lista-produtos/lista-produtos').then(
                ({ ListaProdutos }) => ListaProdutos,
            ),
    },
    {
        path: ':id',
        canActivate: [idProdutoValidoGuard],
        loadComponent: () =>
            import('./components/detalhe-produto/detalhe-produto').then(
                ({ DetalheProduto }) => DetalheProduto,
            ),
    },
];
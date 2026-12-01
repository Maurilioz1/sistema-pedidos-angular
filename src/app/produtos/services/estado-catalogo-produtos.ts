import { inject, Injectable } from '@angular/core';
import { map, shareReplay } from 'rxjs';
import { CatalogoProdutos } from './catalogo-produtos';

@Injectable({ providedIn: 'root' })
export class EstadoCatalogoProdutos {
    private readonly catalogoProdutos = inject(CatalogoProdutos);

    readonly catalogoInicial$ = this.catalogoProdutos.listarProdutos().pipe(
        shareReplay({ bufferSize: 1, refCount: true }),
    );

    readonly totalProdutos$ = this.catalogoInicial$.pipe(
        map((catalogo) => catalogo.total),
    );
}
import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { HttpErrorResponse } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { EstoqueProdutos } from '../../services/estoque-produtos';
import { CatalogoProdutos } from '../../services/catalogo-produtos';

@Component({
  imports: [AsyncPipe, RouterLink, MatButtonModule, MatCardModule],
  selector: 'app-detalhe-produto',
  styleUrl: './detalhe-produto.css',
  templateUrl: './detalhe-produto.html',
})
export class DetalheProduto {
  private readonly rota = inject(ActivatedRoute);
  private readonly catalogoProdutos = inject(CatalogoProdutos);

  protected readonly estoqueProdutos = inject(EstoqueProdutos);

  protected readonly detalhe$ = this.rota.paramMap.pipe(
    map((parametros) => Number(parametros.get('id'))),
    switchMap((id) =>
      this.catalogoProdutos.consultarProduto(id).pipe(
        map((produto) => ({ tipo: 'sucesso', produto }) as const),
        startWith({ tipo: 'carregando' } as const),
        catchError((erro: unknown) =>
          erro instanceof HttpErrorResponse && erro.status === 404
            ? of({ tipo: 'nao-encontrado' } as const)
            : of({ tipo: 'erro' } as const),
        ),
      ),
    ),
  );
}

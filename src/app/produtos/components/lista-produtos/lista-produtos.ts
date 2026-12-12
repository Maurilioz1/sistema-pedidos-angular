import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  of,
  startWith,
  Subject,
  switchMap,
} from 'rxjs';
import { criarPaginadorEmPortugues } from '../../../layout/paginador-em-portugues';
import { CatalogoProdutos } from '../../services/catalogo-produtos';
import { EstadoCatalogoProdutos } from '../../services/estado-catalogo-produtos';
import { EstoqueProdutos } from '../../services/estoque-produtos';

@Component({
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatTableModule,
  ],
  providers: [{ provide: MatPaginatorIntl, useFactory: criarPaginadorEmPortugues }],
  selector: 'app-lista-produtos',
  styleUrl: './lista-produtos.css',
  templateUrl: './lista-produtos.html',
})
export class ListaProdutos {
  protected readonly estoqueProdutos = inject(EstoqueProdutos);
  private readonly catalogoProdutos = inject(CatalogoProdutos);
  private readonly estadoCatalogoProdutos = inject(EstadoCatalogoProdutos);

  protected readonly colunasCatalogo = ['produto', 'estoque'];
  protected readonly tamanhoPagina = 10;
  protected readonly mudancaPagina$ = new Subject<number>();

  protected readonly formularioBusca = new FormGroup({
    termo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.minLength(2)],
    }),
  });

  protected readonly catalogo$ = this.formularioBusca.controls.termo.valueChanges.pipe(
    map((termo) => termo.trim()),
    debounceTime(300),
    startWith(''),
    distinctUntilChanged(),
    switchMap((termo) => {
      if (termo.length === 1) {
        return of({ tipo: 'termo-invalido' } as const);
      }

      return this.mudancaPagina$.pipe(
        startWith(0),
        switchMap((indicePagina) => {
          const consulta$ =
            !termo && indicePagina === 0
              ? this.estadoCatalogoProdutos.catalogoInicial$
              : this.catalogoProdutos.listarProdutos(termo, indicePagina, this.tamanhoPagina);

          return consulta$.pipe(
            map((catalogo) => ({ tipo: 'sucesso', catalogo, indicePagina }) as const),
            startWith({ tipo: 'carregando' } as const),
            catchError(() => of({ tipo: 'erro' } as const)),
          );
        }),
      );
    }),
  );
}

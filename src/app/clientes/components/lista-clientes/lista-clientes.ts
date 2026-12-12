import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatPaginatorIntl, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { catchError, map, of, startWith, Subject, switchMap } from 'rxjs';
import { criarPaginadorEmPortugues } from '../../../layout/paginador-em-portugues';
import { CatalogoClientes } from '../../services/catalogo-clientes';

@Component({
  imports: [AsyncPipe, MatPaginatorModule, MatTableModule],
  providers: [{ provide: MatPaginatorIntl, useFactory: criarPaginadorEmPortugues }],
  selector: 'app-lista-clientes',
  styleUrl: './lista-clientes.css',
  templateUrl: './lista-clientes.html',
})
export class ListaClientes {
  private readonly catalogoClientes = inject(CatalogoClientes);

  protected readonly colunasClientes = ['nome', 'email'];
  protected readonly tamanhoPagina = 10;
  protected readonly mudancaPagina$ = new Subject<number>();

  protected readonly clientes$ = this.mudancaPagina$.pipe(
    startWith(0),
    switchMap((indicePagina) =>
      this.catalogoClientes.listarClientes(indicePagina, this.tamanhoPagina).pipe(
        map((catalogo) => ({ tipo: 'sucesso', catalogo, indicePagina }) as const),
        startWith({ tipo: 'carregando' } as const),
        catchError(() => of({ tipo: 'erro' } as const)),
      ),
    ),
  );
}

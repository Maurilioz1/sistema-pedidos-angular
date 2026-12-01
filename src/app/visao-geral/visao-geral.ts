import { NgStyle, AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { catchError, map, of, startWith } from 'rxjs';
import { AreasVisaoGeral } from './services/areas-visao-geral';
import { CartaoTotal } from './components/cartao-total/cartao-total';
import { CatalogoClientes } from '../clientes/services/catalogo-clientes';
import { EstadoCatalogoProdutos } from '../produtos/services/estado-catalogo-produtos';

@Component({
  imports: [AsyncPipe, NgStyle, CartaoTotal],
  providers: [AreasVisaoGeral],
  selector: 'app-visao-geral',
  styleUrl: './visao-geral.css',
  templateUrl: './visao-geral.html',
})
export class VisaoGeral {
  private readonly totaisVisaoGeral = inject(AreasVisaoGeral);

  protected readonly areas = this.totaisVisaoGeral.listarAreas();
  protected readonly areaSelecionada = signal<string | null>(null);

  protected readonly indicadorProdutos$ = inject(EstadoCatalogoProdutos).totalProdutos$.pipe(
    map((total) => ({ tipo: 'sucesso', total }) as const),
    startWith({ tipo: 'carregando' } as const),
    catchError(() => of({ tipo: 'indisponivel' } as const)),
  );

  protected readonly indicadorClientes$ = inject(CatalogoClientes).consultarTotalClientes().pipe(
    map((total) => ({ tipo: 'sucesso', total }) as const),
    startWith({ tipo: 'carregando' } as const),
    catchError(() => of({ tipo: 'indisponivel' } as const)),
  );
}

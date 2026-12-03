import { AsyncPipe } from '@angular/common';
import { Component, inject, computed } from '@angular/core';
import { catchError, map, of, startWith } from 'rxjs';
import { AreasVisaoGeral } from './services/areas-visao-geral';
import { CartaoTotal } from './components/cartao-total/cartao-total';
import { CatalogoClientes } from '../clientes/services/catalogo-clientes';
import { EstadoCatalogoProdutos } from '../produtos/services/estado-catalogo-produtos';
import { RegistroPedidos } from '../pedidos/services/registro-pedidos';

@Component({
  imports: [AsyncPipe, CartaoTotal],
  providers: [AreasVisaoGeral],
  selector: 'app-visao-geral',
  styleUrl: './visao-geral.css',
  templateUrl: './visao-geral.html',
})
export class VisaoGeral {
  private readonly totaisVisaoGeral = inject(AreasVisaoGeral);

  protected readonly areas = this.totaisVisaoGeral.listarAreas();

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

  private readonly registroPedidos = inject(RegistroPedidos);

  protected readonly totalPedidos = computed(
    () => this.registroPedidos.pedidos()?.length ?? null,
  );
}

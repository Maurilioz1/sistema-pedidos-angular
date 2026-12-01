import { TestBed } from '@angular/core/testing';
import { defer, lastValueFrom, of } from 'rxjs';
import { CatalogoProdutos } from './catalogo-produtos';
import { EstadoCatalogoProdutos } from './estado-catalogo-produtos';

describe('EstadoCatalogoProdutos', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    const estado = TestBed.inject(EstadoCatalogoProdutos);
    expect(estado).toBeTruthy();
  });

  it('compartilha a consulta inicial entre a lista e o indicador', async () => {
    const resposta = { products: [], total: 194, skip: 0, limit: 10 };
    let execucoes = 0;

    TestBed.overrideProvider(CatalogoProdutos, {
      useValue: {
        listarProdutos: () =>
          defer(() => {
            execucoes += 1;
            return of(resposta);
          }),
      },
    });

    const estado = TestBed.inject(EstadoCatalogoProdutos);
    const catalogo = await lastValueFrom(estado.catalogoInicial$);
    const total = await lastValueFrom(estado.totalProdutos$);

    expect(catalogo).toEqual(resposta);
    expect(total).toBe(194);
    expect(execucoes).toBe(1);
  });
});
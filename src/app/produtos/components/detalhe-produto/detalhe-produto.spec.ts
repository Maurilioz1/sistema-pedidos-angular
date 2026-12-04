import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';
import { EstoqueProdutos } from '../../services/estoque-produtos';

import { routes } from '../../../app.routes';
import { CatalogoProdutos } from '../../services/catalogo-produtos';
import { DetalheProduto } from './detalhe-produto';

describe('DetalheProduto', () => {
  it('exibe o produto correspondente ao ID da rota', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        {
          provide: CatalogoProdutos,
          useValue: {
            consultarProduto: (id: number) =>
              of({ id, title: `Produto ${id}`, price: 10, stock: 4 }),
          },
        },
        {
          provide: EstoqueProdutos,
          useValue: { consultarSaldo: () => 2 },
        },
      ],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/produtos/1', DetalheProduto);

    const texto = harness.routeNativeElement?.textContent;
    expect(texto).toContain('Produto 1');
    expect(texto).toContain('Estoque disponível: 2');
  });
});
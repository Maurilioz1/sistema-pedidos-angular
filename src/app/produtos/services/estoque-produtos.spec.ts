import { TestBed } from '@angular/core/testing';
import { RegistroPedidos } from '../../pedidos/services/registro-pedidos';
import { EstoqueProdutos } from './estoque-produtos';

describe('EstoqueProdutos', () => {
  let estoqueProdutos: EstoqueProdutos;
  let quantidadesVendidas: Map<number, number> | null;

  beforeEach(() => {
    quantidadesVendidas = new Map();

    TestBed.configureTestingModule({
      providers: [
        {
          provide: RegistroPedidos,
          useValue: { quantidadesVendidas: () => quantidadesVendidas },
        },
      ],
    });

    estoqueProdutos = TestBed.inject(EstoqueProdutos);
  });

  it('retorna null enquanto as vendas ainda não foram carregadas', () => {
    quantidadesVendidas = null;

    expect(estoqueProdutos.consultarSaldo(1, 4)).toBeNull();
  });

  it('mantém o estoque do catálogo quando o produto não teve vendas', () => {
    quantidadesVendidas = new Map([[2, 3]]);

    expect(estoqueProdutos.consultarSaldo(1, 4)).toBe(4);
  });

  it('desconta as unidades vendidas do produto consultado', () => {
    quantidadesVendidas = new Map([[1, 2], [2, 3]]);

    expect(estoqueProdutos.consultarSaldo(1, 4)).toBe(2);
  });

  it('limita o saldo a zero quando as vendas superam o estoque', () => {
    quantidadesVendidas = new Map([[1, 6]]);

    expect(estoqueProdutos.consultarSaldo(1, 4)).toBe(0);
  });
});
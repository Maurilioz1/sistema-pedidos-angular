import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RegistroPedidos } from './registro-pedidos';
import { EstoqueProdutos } from '../../produtos/services/estoque-produtos';

@Component({ template: '' })
class ComponenteTesteRegistroPedidos {}

describe('RegistroPedidos', () => {
  let service: RegistroPedidos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistroPedidos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('persiste os pedidos e atualiza o saldo do produto após cada venda', async () => {
  const chavePedidos = 'sistema-pedidos:pedidos:v1';
  const armazenamento = window.localStorage;
  const valorAnterior = armazenamento.getItem(chavePedidos);
  armazenamento.removeItem(chavePedidos);

  try {
    const fixture = TestBed.createComponent(ComponenteTesteRegistroPedidos);
    fixture.detectChanges();
    await fixture.whenStable();

    const estoqueProdutos = TestBed.inject(EstoqueProdutos);
    const produtoId = 1;
    const estoqueCatalogo = 5;
    const item = {
      produtoId,
      nomeProduto: 'Caderno',
      quantidade: 1,
      precoUnitarioCentavos: 1500,
    };

    expect(estoqueProdutos.consultarSaldo(produtoId, estoqueCatalogo)).toBe(5);

    expect(service.salvarPedido({
      clienteId: 1,
      nomeCliente: 'Ana',
      itens: [item],
    })).toBe(true);
    expect(estoqueProdutos.consultarSaldo(produtoId, estoqueCatalogo)).toBe(4);

    expect(service.salvarPedido({
      clienteId: 2,
      nomeCliente: 'João',
      itens: [{ ...item, quantidade: 2 }],
    })).toBe(true);
    expect(estoqueProdutos.consultarSaldo(produtoId, estoqueCatalogo)).toBe(2);

    const pedidosPersistidos = JSON.parse(armazenamento.getItem(chavePedidos) ?? '[]');

    expect(pedidosPersistidos).toEqual([
      expect.objectContaining({
        clienteId: 2,
        itens: [{ ...item, quantidade: 2 }],
      }),
      expect.objectContaining({ clienteId: 1, itens: [item] }),
    ]);
  } finally {
    if (valorAnterior === null) {
      armazenamento.removeItem(chavePedidos);
    } else {
      armazenamento.setItem(chavePedidos, valorAnterior);
    }
  }
});
});

import { Router } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Component, inject, signal, computed } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, forkJoin, map, of } from 'rxjs';
import type { ItemPedido } from '../../models/pedido';
import { calcularTotalCentavos } from '../../models/pedido';
import { RegistroPedidos } from '../../services/registro-pedidos';
import { formatarValorPedido } from '../../utils/formatar-valor-pedido';
import { CatalogoClientes } from '../../../clientes/services/catalogo-clientes';
import type { ClienteDoCatalogo } from '../../../clientes/services/catalogo-clientes';
import { EstoqueProdutos } from '../../../produtos/services/estoque-produtos';
import type { ProdutoDoCatalogo } from '../../../produtos/services/catalogo-produtos';
import { EstadoCatalogoProdutos } from '../../../produtos/services/estado-catalogo-produtos';

@Component({
  imports: [AsyncPipe, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  selector: 'app-novo-pedido',
  styleUrl: './novo-pedido.css',
  templateUrl: './novo-pedido.html',
})
export class NovoPedido {
  private readonly router = inject(Router);
  private readonly registroPedidos = inject(RegistroPedidos);
  protected readonly formatarValorPedido = formatarValorPedido;
  private readonly catalogoClientes = inject(CatalogoClientes);
  private readonly estadoCatalogoProdutos = inject(EstadoCatalogoProdutos);

  protected readonly erroItem = signal<string | null>(null);
  protected readonly erroPedido = signal<string | null>(null);
  protected readonly estoqueProdutos = inject(EstoqueProdutos);
  protected readonly itens = signal<readonly ItemPedido[]>([]);
  protected readonly totalCentavos = computed(() => calcularTotalCentavos(this.itens()));

  protected readonly clienteId = new FormControl<number | null>(null, {
    validators: [Validators.required],
  });

  protected readonly formularioItem = new FormGroup({
    produtoId: new FormControl<number | null>(null, {
      validators: [Validators.required],
    }),
    quantidade: new FormControl<number | null>(1, {
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  protected readonly opcoes$ = forkJoin({
    clientes: this.catalogoClientes.listarClientes(),
    produtos: this.estadoCatalogoProdutos.catalogoInicial$,
  }).pipe(
    map(({ clientes, produtos }) => ({
      tipo: 'sucesso',
      clientes: clientes.users,
      produtos: produtos.products,
    }) as const),
    catchError(() => of({ tipo: 'erro' } as const)),
  );

  protected adicionarItem(produtos: readonly ProdutoDoCatalogo[]): void {
    const { produtoId, quantidade } = this.formularioItem.getRawValue();

    if (this.clienteId.value === null) {
      this.erroItem.set('Selecione um cliente antes de adicionar itens.');
      return;
    }

    const produto = produtos.find((opcao) => opcao.id === produtoId);

    if (!produto || quantidade === null || !Number.isSafeInteger(quantidade) || quantidade < 1) {
      this.erroItem.set('Selecione um produto e informe uma quantidade inteira maior que zero.');
      return;
    }

    const itens = this.itens();
    const itemExistente = itens.find((item) => item.produtoId === produto.id);
    const quantidadeTotal = (itemExistente?.quantidade ?? 0) + quantidade;
    const saldo = this.estoqueProdutos.consultarSaldo(produto.id, produto.stock);

    if (saldo === null) {
      this.erroItem.set('Não foi possível verificar o estoque disponível.');
      return;
    }

    if (quantidadeTotal > saldo) {
      this.erroItem.set(`Estoque disponível para este produto: ${saldo}.`);
      return;
    }

    if (itemExistente) {
      this.itens.set(
        itens.map((item) =>
          item.produtoId === produto.id ? { ...item, quantidade: quantidadeTotal } : item,
        ),
      );
    } else {
      this.itens.set([
        ...itens,
        {
          produtoId: produto.id,
          nomeProduto: produto.title,
          quantidade,
          precoUnitarioCentavos: Math.round(produto.price * 100),
        },
      ]);
    }

    this.clienteId.disable();
    this.erroItem.set(null);
    this.formularioItem.controls.quantidade.reset(1);
  }

  protected obterClienteSelecionado(clientes: readonly ClienteDoCatalogo[]) {
    return clientes.find((cliente) => cliente.id === this.clienteId.value);
  }

  protected removerItem(produtoId: number): void {
    const itensRestantes = this.itens().filter((item) => item.produtoId !== produtoId);

    this.itens.set(itensRestantes);
    this.erroItem.set(null);

    if (itensRestantes.length === 0) {
      this.clienteId.enable();
    }
  }

  protected salvarPedido(
    clientes: readonly ClienteDoCatalogo[],
    produtos: readonly ProdutoDoCatalogo[],
  ): void {
    this.erroPedido.set(null);

    const cliente = this.obterClienteSelecionado(clientes);
    const itens = this.itens();

    if (!cliente || itens.length === 0) {
      this.erroPedido.set('Selecione um cliente e adicione pelo menos um item.');
      return;
    }

    for (const item of itens) {
      const produto = produtos.find((opcao) => opcao.id === item.produtoId);
      const saldo = produto
        ? this.estoqueProdutos.consultarSaldo(produto.id, produto.stock)
        : null;

      if (saldo === null || item.quantidade > saldo) {
        this.erroPedido.set(`Confira o estoque disponível de ${item.nomeProduto}.`);
        return;
      }
    }

    const salvo = this.registroPedidos.salvarPedido({
      clienteId: cliente.id,
      nomeCliente: `${cliente.firstName} ${cliente.lastName}`,
      itens,
    });

    if (!salvo) {
      this.erroPedido.set('Não foi possível salvar o pedido neste navegador.');
      return;
    }

    this.itens.set([]);
    void this.router.navigate(['/pedidos']);
  }
}

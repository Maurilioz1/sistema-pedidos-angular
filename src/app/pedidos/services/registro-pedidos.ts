import { DOCUMENT } from '@angular/common';
import { afterNextRender, inject, Injectable, signal, computed } from '@angular/core';
import type { Pedido } from '../models/pedido';

const CHAVE_PEDIDOS = 'sistema-pedidos:pedidos:v1';

@Injectable({ providedIn: 'root' })
export class RegistroPedidos {
    private readonly documento = inject(DOCUMENT);
    private readonly pedidosSalvos = signal<readonly Pedido[] | null>(null);

    readonly pedidos = this.pedidosSalvos.asReadonly();

    readonly quantidadesVendidas = computed<ReadonlyMap<number, number> | null>(() => {
        const pedidos = this.pedidos();

        if (pedidos === null) {
            return null;
        }

        const quantidades = new Map<number, number>();

        for (const pedido of pedidos) {
            for (const item of pedido.itens) {
                const quantidadeVendida = quantidades.get(item.produtoId) ?? 0;
                quantidades.set(item.produtoId, quantidadeVendida + item.quantidade);
            }
        }

        return quantidades;
    });

    constructor() {
        afterNextRender(() => {
            try {
                const armazenamento = this.documento.defaultView?.localStorage;
                if (!armazenamento) return;

                const conteudo = armazenamento.getItem(CHAVE_PEDIDOS);
                if (conteudo === null) {
                    this.pedidosSalvos.set([]);
                    return;
                }

                const dados: unknown = JSON.parse(conteudo);
                if (Array.isArray(dados)) {
                    this.pedidosSalvos.set(dados);
                }
            } catch {
                this.pedidosSalvos.set(null);
            }
        });
    }

    salvarPedido(dados: Omit<Pedido, 'id' | 'criadoEm'>): boolean {
        const janela = this.documento.defaultView;
        const pedidos = this.pedidosSalvos();

        if (!janela || pedidos === null || dados.itens.length === 0) {
            return false;
        }

        try {
            const pedido: Pedido = {
                ...dados,
                id: janela.crypto.randomUUID(),
                criadoEm: new Date().toISOString(),
            };

            const pedidosAtualizados = [pedido, ...pedidos];

            janela.localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(pedidosAtualizados));
            this.pedidosSalvos.set(pedidosAtualizados);

            return true;
        } catch {
            return false;
        }
    }
}
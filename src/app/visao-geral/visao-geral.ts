import { Component, inject, signal } from '@angular/core';
import { NgStyle } from '@angular/common';
import { TotaisVisaoGeral } from './services/totais-visao-geral';
import { CartaoTotal } from './components/cartao-total/cartao-total';

@Component({
  imports: [NgStyle, CartaoTotal],
  providers: [TotaisVisaoGeral],
  selector: 'app-visao-geral',
  styleUrl: './visao-geral.css',
  templateUrl: './visao-geral.html',
})
export class VisaoGeral {
  private readonly totaisVisaoGeral = inject(TotaisVisaoGeral);

  protected readonly totais = this.totaisVisaoGeral.listarTotais();
  protected readonly areaSelecionada = signal<string | null>(null);
}

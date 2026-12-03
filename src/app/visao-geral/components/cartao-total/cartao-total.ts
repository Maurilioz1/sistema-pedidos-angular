import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-cartao-total',
  styleUrl: './cartao-total.css',
  templateUrl: './cartao-total.html',
})
export class CartaoTotal {
  readonly area = input.required<string>();
  readonly rota = input.required<string>();
  readonly resumo = input.required<number | string>();
}

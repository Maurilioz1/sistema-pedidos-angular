import { RouterLink } from '@angular/router';
import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  imports: [RouterLink, MatCardModule],
  selector: 'app-cartao-total',
  styleUrl: './cartao-total.css',
  templateUrl: './cartao-total.html',
})
export class CartaoTotal {
  readonly area = input.required<string>();
  readonly rota = input.required<string>();
  readonly resumo = input.required<number | string>();
}

import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { calcularTotalCentavos } from '../../models/pedido';
import { RegistroPedidos } from '../../services/registro-pedidos';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-pagina-pedidos',
  styleUrl: './pagina-pedidos.css',
  templateUrl: './pagina-pedidos.html',
})
export class PaginaPedidos {
  protected readonly pedidos = inject(RegistroPedidos).pedidos;
  protected readonly calcularTotalCentavos = calcularTotalCentavos;
}
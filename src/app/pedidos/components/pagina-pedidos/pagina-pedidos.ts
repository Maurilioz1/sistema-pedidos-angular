import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { calcularTotalCentavos } from '../../models/pedido';
import { RegistroPedidos } from '../../services/registro-pedidos';
import { formatarValorPedido } from '../../utils/formatar-valor-pedido';

@Component({
  imports: [RouterLink, MatButtonModule],
  selector: 'app-pagina-pedidos',
  styleUrl: './pagina-pedidos.css',
  templateUrl: './pagina-pedidos.html',
})
export class PaginaPedidos {
  protected readonly pedidos = inject(RegistroPedidos).pedidos;
  protected readonly calcularTotalCentavos = calcularTotalCentavos;
  protected readonly formatarValorPedido = formatarValorPedido;
}
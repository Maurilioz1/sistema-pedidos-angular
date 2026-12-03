import { RouterOutlet } from '@angular/router';
import { Component, signal } from '@angular/core';
import { Cabecalho } from './layout/cabecalho/cabecalho';

@Component({
  imports: [RouterOutlet, Cabecalho],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Sistema de Pedidos');
}

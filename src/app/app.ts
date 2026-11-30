import { RouterOutlet } from '@angular/router';
import { Component, signal } from '@angular/core';
import { Cabecalho } from './layout/cabecalho/cabecalho';
import { VisaoGeralModule } from './visao-geral/visao-geral.module';

@Component({
  imports: [RouterOutlet, Cabecalho, VisaoGeralModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Sistema de Pedidos');
}
